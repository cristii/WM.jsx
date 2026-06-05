use std::sync::{Arc, Mutex};
use std::thread;

use serde::Serialize;
use tauri::{AppHandle, Emitter};
use x11rb::connection::Connection;
use x11rb::protocol::xproto::{ConfigureWindowAux, ConnectionExt, StackMode};
use x11rb::protocol::Event;

use super::state::WMState;
use super::x11;

#[derive(Debug, Clone, Serialize)]
pub struct WindowPayload {
    pub window_id: u32,
    pub event_type: &'static str,
    pub workspace: Option<u32>,
}

pub fn spawn_x11_event_loop(app_handle: AppHandle, state: Arc<Mutex<WMState>>) {
    thread::spawn(move || {
        if let Err(error) = run_x11_event_loop(app_handle.clone(), state) {
            let _ = app_handle.emit("wm-error", error);
        }
    });
}

fn run_x11_event_loop(app_handle: AppHandle, state: Arc<Mutex<WMState>>) -> Result<(), String> {
    let context = x11::connect_as_wm()?;

    loop {
        let event = context
            .connection
            .wait_for_event()
            .map_err(|error| format!("failed while waiting for X11 event: {error}"))?;

        match event {
            Event::MapRequest(event) => {
                let managed = {
                    let mut state = state
                        .lock()
                        .map_err(|_| "WM state lock poisoned".to_string())?;
                    state.add_window(event.window)
                };

                let _ = context.connection.configure_window(
                    event.window,
                    &ConfigureWindowAux::new().stack_mode(StackMode::ABOVE),
                );
                context
                    .connection
                    .map_window(event.window)
                    .map_err(|error| {
                        format!("failed to map X11 window {}: {error}", event.window)
                    })?;
                context.connection.flush().map_err(|error| {
                    format!("failed to flush map request for {}: {error}", event.window)
                })?;

                let _ = app_handle.emit(
                    "native-window-created",
                    WindowPayload {
                        window_id: managed.id,
                        event_type: "CREATE",
                        workspace: Some(managed.workspace),
                    },
                );
                let _ = app_handle.emit("focus-changed", Some(managed.id));
            }
            Event::DestroyNotify(event) => {
                emit_destroy_if_managed(&app_handle, &state, event.window)?;
            }
            Event::UnmapNotify(event) => {
                emit_destroy_if_managed(&app_handle, &state, event.window)?;
            }
            _ => {}
        }
    }
}

fn emit_destroy_if_managed(
    app_handle: &AppHandle,
    state: &Arc<Mutex<WMState>>,
    window_id: u32,
) -> Result<(), String> {
    let removed = {
        let mut state = state
            .lock()
            .map_err(|_| "WM state lock poisoned".to_string())?;
        state.remove_window(window_id)
    };

    if let Some(managed) = removed {
        let _ = app_handle.emit(
            "native-window-destroyed",
            WindowPayload {
                window_id: managed.id,
                event_type: "DESTROY",
                workspace: Some(managed.workspace),
            },
        );
    }

    Ok(())
}
