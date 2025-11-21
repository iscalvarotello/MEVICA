MevicaApp.controller('pdfViewerController', ['$scope', '$http', '$filter', '$window', function ($scope, $http, $filter, $window) {



	function getUrlVars() {
		var vars = {};
		var parts = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function (m, key, value) {
			vars[key] = value;
		});
		return vars;
	}

	var pdfName = getUrlVars()["pdfpath"];
	console.log("pdfName :" + pdfName);


	$scope.pdfUrl = 'temp/link/docs/' + pdfName;
	$scope.ispdf = false;
	$scope.pdfName = pdfName;
	$scope.scroll = 0;
	$scope.loading = 'loading';

	$scope.AnalyseIfIsPDF = function () {
		if ($scope.pdfUrl.includes(".pdf")) {
			$scope.ispdf = true;

		} else {
			$scope.ispdf = false;
		}
	};

	$scope.getNavStyle = function (scroll) {
		if (scroll > 100) return 'pdf-controls fixed';
		else return 'pdf-controls';
	};

	$scope.onError = function (error) {
		console.log(error);
	};

	$scope.onLoad = function () {
		$scope.loading = '';
	};

	$scope.onProgress = function (progressData) {
		//console.log(progressData);
	};
	
	$scope.AnalyseIfIsPDF();

}]);