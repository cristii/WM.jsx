use x11rb::connection::Connection;
use x11rb::protocol::xproto::{ChangeWindowAttributesAux, ConnectionExt, EventMask, Window};
use x11rb::rust_connection::RustConnection;

pub struct X11Context {
    pub connection: RustConnection,
    pub root: Window,
}

pub fn connect() -> Result<X11Context, String> {
    let (connection, screen_num) = x11rb::connect(None)
        .map_err(|error| format!("failed to connect to X11 server: {error}"))?;
    let root = connection.setup().roots[screen_num].root;
    Ok(X11Context { connection, root })
}

pub fn connect_as_wm() -> Result<X11Context, String> {
    let context = connect()?;
    let mask = EventMask::SUBSTRUCTURE_REDIRECT | EventMask::SUBSTRUCTURE_NOTIFY;
    let attrs = ChangeWindowAttributesAux::new().event_mask(mask);

    context
        .connection
        .change_window_attributes(context.root, &attrs)
        .map_err(|error| format!("failed to select X11 root events: {error}"))?;
    context
        .connection
        .flush()
        .map_err(|error| format!("failed to flush X11 root event selection: {error}"))?;

    Ok(context)
}
