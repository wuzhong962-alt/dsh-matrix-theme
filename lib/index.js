/**
 * dsh-matrix-theme — host half (intentionally a no-op).
 *
 * All of the work happens in the browser bundle (`lib/client.js`), which the
 * client-modules scanner discovers through the package's `dsh.client`
 * declaration, serves at `/plugins/dsh-matrix-theme/client.js`, and loads at
 * boot because `immediately: true`.
 *
 * This file only exists so the plugin is a valid Cordis entry in the web
 * profile (the client-modules registry requires a live loader fiber for the
 * package before it will serve the browser bundle).
 */

/** Cordis plugin name. */
const name = "dsh-matrix-theme";

/** No host services required — this plugin is browser-only. */
const inject = [];

/**
 * Host-side apply: nothing to do on the server.
 * @param ctx - host plugin context (unused).
 */
function apply(ctx) {
	// Intentionally empty: the skin is a pure browser-side side effect.
}

export { apply, inject, name };
