#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Rect {
    pub x: i32,
    pub y: i32,
    pub width: u32,
    pub height: u32,
}

pub fn vertical_split(
    count: usize,
    screen_width: u32,
    screen_height: u32,
    bar_height: u32,
    gap: u32,
) -> Vec<Rect> {
    if count == 0 {
        return Vec::new();
    }

    let available_width = screen_width.saturating_sub(gap * (count as u32 + 1));
    let available_height = screen_height
        .saturating_sub(bar_height)
        .saturating_sub(gap * 2);
    let cell_width = (available_width / count as u32).max(1);
    let y = (bar_height + gap) as i32;

    (0..count)
        .map(|index| {
            let x = gap + index as u32 * (cell_width + gap);
            let width = if index == count - 1 {
                screen_width.saturating_sub(gap).saturating_sub(x).max(1)
            } else {
                cell_width
            };

            Rect {
                x: x as i32,
                y,
                width,
                height: available_height.max(1),
            }
        })
        .collect()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn one_window_fills_area_below_panel() {
        assert_eq!(
            vertical_split(1, 1280, 720, 36, 8),
            vec![Rect {
                x: 8,
                y: 44,
                width: 1264,
                height: 668,
            }]
        );
    }

    #[test]
    fn three_windows_split_width() {
        let rects = vertical_split(3, 1280, 720, 36, 8);
        assert_eq!(rects.len(), 3);
        assert_eq!(rects[0].x, 8);
        assert_eq!(rects[1].x, 432);
        assert_eq!(rects[2].x, 856);
    }
}
