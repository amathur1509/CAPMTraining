sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"capapplication/test/integration/pages/PoDetailsList",
	"capapplication/test/integration/pages/PoDetailsObjectPage",
	"capapplication/test/integration/pages/POItemsObjectPage"
], function (JourneyRunner, PoDetailsList, PoDetailsObjectPage, POItemsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('capapplication') + '/test/flpSandbox.html#capapplication-tile',
        pages: {
			onThePoDetailsList: PoDetailsList,
			onThePoDetailsObjectPage: PoDetailsObjectPage,
			onThePOItemsObjectPage: POItemsObjectPage
        },
        async: true
    });

    return runner;
});

