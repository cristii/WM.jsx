mod wm;

use std::sync::{Arc, Mutex};
use tauri::Manager;
use wm::state::WMState;

fn main() {
    let wm_state = Arc::new(Mutex::new(WMState::default()));

    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .manage(wm_state.clone())
        .invoke_handler(tauri::generate_handler![
            wm::commands::resize_native_window,
            wm::commands::close_native_window,
            wm::commands::focus_next_window,
            wm::commands::focus_prev_window,
            wm::commands::switch_workspace,
            wm::commands::reload_config,
            wm::commands::quit_wm
        ])
        .setup(move |app| {
            if let Some(window) = app.get_webview_window("main") {
                let _ = window.set_always_on_top(true);
                let _ = window.set_decorations(false);
                let _ = window.set_fullscreen(true);
            }

            wm::events::spawn_x11_event_loop(app.handle().clone(), wm_state.clone());
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("failed to run WM.jsx");
}
