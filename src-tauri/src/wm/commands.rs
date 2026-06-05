use std::sync::{Arc, Mutex};

use tauri::{AppHandle, Emitter, State};
use x11rb::connection::Connection;
use x11rb::protocol::xproto::{ConfigureWindowAux, ConnectionExt, InputFocus, Window};

use super::state::WMState;
use super::x11;

type SharedWMState = Arc<Mutex<WMState>>;

#[tauri::command]
pub fn resize_native_window(
    window_id: u32,
    x: i32,
    y: i32,
    width: u32,
    height: u32,
) -> Result<(), String> {
    let context = x11::connect()?;
    context
        .connection
        .configure_window(
            window_id as Window,
            &ConfigureWindowAux::new()
                .x(x)
                .y(y)
                .width(width)
                .height(height),
        )
        .map_err(|error| format!("failed to resize X11 window {window_id}: {error}"))?;
    context
        .connection
        .flush()
        .map_err(|error| format!("failed to flush resize for X11 window {window_id}: {error}"))
}

#[tauri::command]
pub fn close_native_window(window_id: u32, state: State<'_, SharedWMState>) -> Result<(), String> {
    let context = x11::connect()?;
    context
        .connection
        .destroy_window(window_id as Window)
        .map_err(|error| format!("failed to destroy X11 window {window_id}: {error}"))?;
    context
        .connection
        .flush()
        .map_err(|error| format!("failed to flush destroy for X11 window {window_id}: {error}"))?;

    let mut state = state
        .lock()
        .map_err(|_| "WM state lock poisoned".to_string())?;
    state.remove_window(window_id);
    Ok(())
}

#[tauri::command]
pub fn focus_next_window(
    app_handle: AppHandle,
    state: State<'_, SharedWMState>,
) -> Result<(), String> {
    focus_window(app_handle, state, FocusDirection::Next)
}

#[tauri::command]
pub fn focus_prev_window(
    app_handle: AppHandle,
    state: State<'_, SharedWMState>,
) -> Result<(), String> {
    focus_window(app_handle, state, FocusDirection::Prev)
}

#[tauri::command]
pub fn switch_workspace(
    workspace: u32,
    app_handle: AppHandle,
    state: State<'_, SharedWMState>,
) -> Result<(), String> {
    if workspace == 0 {
        return Err("workspace must be greater than 0".to_string());
    }

    {
        let mut state = state
            .lock()
            .map_err(|_| "WM state lock poisoned".to_string())?;
        state.active_workspace = workspace;
    }

    app_handle
        .emit("workspace-changed", workspace)
        .map_err(|error| format!("failed to emit workspace change: {error}"))
}

#[tauri::command]
pub fn reload_config(app_handle: AppHandle) -> Result<(), String> {
    app_handle
        .emit("wm-error", "Config reload is stubbed for the MVP")
        .map_err(|error| format!("failed to emit config reload status: {error}"))
}

#[tauri::command]
pub fn quit_wm(app_handle: AppHandle) -> Result<(), String> {
    app_handle.exit(0);
    Ok(())
}

enum FocusDirection {
    Next,
    Prev,
}

fn focus_window(
    app_handle: AppHandle,
    state: State<'_, SharedWMState>,
    direction: FocusDirection,
) -> Result<(), String> {
    let target = {
        let mut state = state
            .lock()
            .map_err(|_| "WM state lock poisoned".to_string())?;
        match direction {
            FocusDirection::Next => state.focus_next(),
            FocusDirection::Prev => state.focus_prev(),
        }
    };

    let Some(window_id) = target else {
        app_handle
            .emit("focus-changed", Option::<u32>::None)
            .map_err(|error| format!("failed to emit empty focus: {error}"))?;
        return Ok(());
    };

    let context = x11::connect()?;
    context
        .connection
        .set_input_focus(
            InputFocus::POINTER_ROOT,
            window_id as Window,
            x11rb::CURRENT_TIME,
        )
        .map_err(|error| format!("failed to focus X11 window {window_id}: {error}"))?;
    context
        .connection
        .flush()
        .map_err(|error| format!("failed to flush focus for X11 window {window_id}: {error}"))?;

    app_handle
        .emit("focus-changed", Some(window_id))
        .map_err(|error| format!("failed to emit focus change: {error}"))
}
