use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RuntimeConfig {
    pub active_theme: String,
    pub workspace_count: u32,
}

impl Default for RuntimeConfig {
    fn default() -> Self {
        Self {
            active_theme: "minimal-blue".to_string(),
            workspace_count: 5,
        }
    }
}

pub fn load_runtime_config() -> RuntimeConfig {
    RuntimeConfig::default()
}
