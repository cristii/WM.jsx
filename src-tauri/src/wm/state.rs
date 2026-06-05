use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
pub struct ManagedWindow {
    pub id: u32,
    pub workspace: u32,
    pub floating: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct WMState {
    pub windows: Vec<ManagedWindow>,
    pub active_workspace: u32,
    pub focused_window: Option<u32>,
}

impl Default for WMState {
    fn default() -> Self {
        Self {
            windows: Vec::new(),
            active_workspace: 1,
            focused_window: None,
        }
    }
}

impl WMState {
    pub fn add_window(&mut self, id: u32) -> ManagedWindow {
        if let Some(existing) = self.windows.iter().find(|window| window.id == id) {
            return existing.clone();
        }

        let managed = ManagedWindow {
            id,
            workspace: self.active_workspace,
            floating: false,
        };
        self.focused_window = Some(id);
        self.windows.push(managed.clone());
        managed
    }

    pub fn remove_window(&mut self, id: u32) -> Option<ManagedWindow> {
        let index = self.windows.iter().position(|window| window.id == id)?;
        let removed = self.windows.remove(index);
        if self.focused_window == Some(id) {
            self.focused_window = self.windows.last().map(|window| window.id);
        }
        Some(removed)
    }

    pub fn focus_next(&mut self) -> Option<u32> {
        if self.windows.is_empty() {
            self.focused_window = None;
            return None;
        }

        let current_index = self
            .focused_window
            .and_then(|id| self.windows.iter().position(|window| window.id == id))
            .unwrap_or(0);
        let next_index = (current_index + 1) % self.windows.len();
        self.focused_window = Some(self.windows[next_index].id);
        self.focused_window
    }

    pub fn focus_prev(&mut self) -> Option<u32> {
        if self.windows.is_empty() {
            self.focused_window = None;
            return None;
        }

        let current_index = self
            .focused_window
            .and_then(|id| self.windows.iter().position(|window| window.id == id))
            .unwrap_or(0);
        let prev_index = if current_index == 0 {
            self.windows.len() - 1
        } else {
            current_index - 1
        };
        self.focused_window = Some(self.windows[prev_index].id);
        self.focused_window
    }
}
