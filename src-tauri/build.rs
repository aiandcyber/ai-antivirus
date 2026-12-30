/// Sign-in settings shared with the web code; auth.rs reads them with env!().
const AUTH_CONFIG: &str = "../auth.config.json";

fn main() {
    println!("cargo:rerun-if-changed={AUTH_CONFIG}");
    let text = std::fs::read_to_string(AUTH_CONFIG)
        .unwrap_or_else(|e| panic!("cannot read {AUTH_CONFIG}: {e}"));
    let config: serde_json::Value =
        serde_json::from_str(&text).unwrap_or_else(|e| panic!("invalid {AUTH_CONFIG}: {e}"));
    for (key, var) in [
        ("domain", "AUTH0_DOMAIN"),
        ("clientId", "AUTH0_CLIENT_ID"),
        ("audience", "AUTH0_AUDIENCE"),
    ] {
        let value = config[key].as_str().map(str::trim).unwrap_or_default();
        assert!(!value.is_empty(), "{AUTH_CONFIG}: \"{key}\" is missing");
        println!("cargo:rustc-env={var}={value}");
    }

    tauri_build::build()
}
