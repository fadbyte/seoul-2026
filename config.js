// Supabase connection for the shared travellers list.
// Both values are safe to publish — the passcode check happens inside Supabase.
// Find them in Supabase -> Project Settings -> API Keys (use the publishable key).
// Leave them empty and the site shows the built-in list, read-only.
window.TRIP_CONFIG = {
  supabaseUrl: "https://nvenqgilyshzqlouqgxc.supabase.co",
  supabaseAnonKey: "sb_publishable_vfS2Hw1NyGM2dTB0_9d0CA_R1XBgYwe"
};
