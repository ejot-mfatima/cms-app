// Async bootstrap pattern — required for Module Federation remotes.
// Defers execution so the host can negotiate shared module versions first.
void import('./bootstrap');
