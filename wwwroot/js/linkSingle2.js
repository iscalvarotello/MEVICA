MevicaApp.controller('linkSingleCtrl', ['$scope', '$http', '$filter', '$window', function ($scope, $http, $filter, $window) {
	$scope.Links = [];
	$scope.vCardLink = "";
	$scope.OS = "";

	function getUrlVars() {
		var vars = {};
		var parts = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function (m, key, value) {
			vars[key] = value;
		});
		return vars;
	}

	var linkId = getUrlVars()["linkid"];
	console.log("Link_id :" + linkId);

	$scope.getLinksFiltered = function (linkId) {
		$http.get("../api/getLinksFiltered/" + linkId).then(function (result) {
			if (result.data !== "") {
				$scope.Links = result.data;
				$scope.getOS($scope.Links);

				$("#insertLink").html('<div>' + result.data[0].contenido + '</div>');
			}
		});
	};

	$scope.Share = function (link, nombres, especialidad) {
		if (navigator.share) {
			navigator.share({
				title: 'Mevica Smart Hub',
				text: '¡Te comparto esta e-SmartCard! ' + nombres + "/" + especialidad,
				url: link,
			})
				.then(() => console.log('Successful share'))
				.catch((error) => console.log('Error sharing', error));
		}
	};



	$scope.sharelink = function (link, nombres, especialidad) {

		
		FB.ui({
			app_id:758059891637517,
				display: 'popup',
			method: 'share',
			quote: '¡Te comparto esta e- SmartCard! ' + nombres + "/" + especialidad,
			href: link,
			redirect_uri: link
			}, function (response) { });
		
	};

	$scope.getOS = function (links) {

		var userAgent = navigator.userAgent || navigator.vendor || window.opera;

		if (/Mozilla|Chrome|Safari/i.test(userAgent)) {

			$scope.OS = "Windows desktop";
			$scope.vCardLink = links[0].vcf + "3.0.vcf";
		}

		// Windows Phone must come first because its UA also contains "Android"
		if (/windows phone/i.test(userAgent)) {
			$scope.vCardLink = links[0].vcf + "3.0.vcf";
			
		}

		if (/android/i.test(userAgent)) {
			$scope.OS = "Android";
			$scope.vCardLink = links[0].vcf + "3.0.vcf";
		}

		// iOS detection from: http://stackoverflow.com/a/9039885/177710
		if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
			$scope.OS = "iOS";
			$scope.vCardLink = links[0].vcf + "4.0.vcf";
		}

		//alert("OS:" + $scope.OS);
	};

	$scope.go = function (value) {
		var url = "";

		if (value === "tel") {
			url = "Tel:" + $scope.Links[0].tel;
		} else if (value === "facebook")
		{
			url = $scope.Links[0].facebook;
		}
		else if (value === "instagram") {
			url = $scope.Links[0].instagram;
		}
		else if (value === "whatsapp") {
			url = "https://api.whatsapp.com/send?phone=52" + $scope.Links[0].whatsapp;
		}
		else if (value === "correo") {
			url = "Mailto:" + $scope.Links[0].correo;
		}
		else if (value === "web") {
			url = "//" + $scope.Links[0].paginaWeb;
		}
		else if (value === "ubicacion1") {
			url = $scope.Links[0].ubicacion1;
		}
		else if (value === "ubicacion2") {
			url = $scope.Links[0].ubicacion2;
		}

		//alert("URL:" + url);
		window.open(url);
	};




	$scope.getLinksFiltered(linkId);
	

}]);