use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct X11KeybindingPlan {
    pub shortcut: String,
    pub action: String,
}

pub fn planned_global_key_support() -> &'static str {
    "X11 key grabs will live here after the React MVP keymap is validated."
}
