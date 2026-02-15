// randomized webring
// based on: webstring by june @ juneish.neocities.org

{
	let webring = {
		// sites in the ring
		sites: [
			"https://julians-art.neocities.org/webrings/ringa",
			"https://julians-art.neocities.org",
			"https://klara.nz",
			"https://catdya.com",
			"https://lioxly.neocities.org",
			"https://eliza.nz/",
		],
		// widget html
		// PREV and NEXT are replaced with neighbors' urls
		// RAND replaced with random page from list
		widgets: {
			default: `<div id="ringa-webring" style="display: grid; gap: 8px; grid-template-columns: 60px 100px 60px; justify-content: center; row-gap: 0px; align-items: center;">
				<a href="PREV" class="widget">prev</a>
				<a href="https://julians-art.neocities.org/webrings/ringa" class="widget"><img src="https://julians-art.neocities.org/webrings/ringa/ringawidget.gif" alt="ringa poetry webring"></a>
				<a href="NEXT" class="widget">next</a>
				<div></div>
        <a href="RAND" class="widget" style="justify-self:center; align-self: center">random site</a>
			</div>`,
			error: `<div>this site isn't part of the webring yet</div>`,
		},
	};
	// code
	let random = webring.sites[Math.floor(Math.random() * webring.sites.length)];
	webring.idx = webring.sites.findIndex(site => location.href.startsWith(site));
	document.currentScript.outerHTML = webring.idx === -1 ? webring.widgets.error :
		(webring.widgets[document.currentScript.dataset.widget] ?? webring.widgets.default)
		.replace("PREV", webring.sites.at(webring.idx - 1))
		.replace("NEXT", webring.sites[(webring.idx + 1) % webring.sites.length])
        .replace("RAND", random);
}