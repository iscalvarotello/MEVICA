 MevicaApp.controller('linkSingleCtrl', ['$scope', '$http', '$filter', '$window', function ($scope, $http, $filter, $window) {
	$scope.Links = [];
	$scope.vCardLink = "";
	$scope.OS = "";
	$scope.isMerida = false;
	$scope.filesCarousel = {};
	$scope.showCarousel = false;
	$scope.views = {};
	$scope.isactivado = false;
	$scope.codigook = false;
	$scope.isiphone = false;
	$scope.codigoactivaciongood = "";
	$scope.services = [];
	$scope.ShowBasicServices = true;
	$scope.ShowButtonMore = false;
	$scope.ShowUbicacion1 = false;
	$scope.ShowUbicacion2 = false;
	 $scope.ShowUbicacion3 = false;
	 $scope.random = (new Date()).getTime();
	 
	 $scope.LinksResaltados = [];

	function getUrlVars() {
		var vars = {};
		var parts = {};
		parts = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function (m, key, value) {
			vars[key] = value;
		});
		return vars;
	}

	var linkId = getUrlVars()["linkid"];

	function ValidateDispositive(){

		var userAgent = navigator.userAgent || navigator.vendor || window.opera;

		if (/android/i.test(userAgent)) {
			$scope.isiphone = false;
		}

		if (/Mac|iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
			$scope.isiphone = true;
		}
	};
	
	 $scope.exampleShowMoreServices = function(){
                $scope.ShowBasicServices =! $scope.ShowBasicServices;
            }
			
	 $scope.exampleShowUbicacion1 = function(){
                $scope.ShowUbicacion1 =! $scope.ShowUbicacion1;
				$scope.ShowUbicacion2 = false;
				$scope.ShowUbicacion3 = false;
            }
			
	$scope.exampleShowUbicacion2 = function(){
                $scope.ShowUbicacion2 =! $scope.ShowUbicacion2;
				$scope.ShowUbicacion1 = false;
				$scope.ShowUbicacion3 = false;
            }
			
	$scope.exampleShowUbicacion3 = function(){
                $scope.ShowUbicacion3 =! $scope.ShowUbicacion3;
				$scope.ShowUbicacion1 = false;
				$scope.ShowUbicacion2 = false;
            }

	ValidateDispositive();

	$scope.validateCode = function () {

		var codigoactivacion = "";

		if (document.querySelectorAll('.codeActivation').length > 0)
		{
			for (var value = 0; value < document.querySelectorAll('.codeActivation').length; value++)
			{
				codigoactivacion += document.querySelectorAll('.codeActivation')[value].value;
			}

		}

		if (codigoactivacion !== undefined && codigoactivacion.length == 4) {

			var data = new FormData();
			data.append('linkId', linkId);
			data.append('codigoactivacion', codigoactivacion);

			$http.post("../api/validateCode/", data, {
				headers: { 'Content-Type': undefined },
				transformRequest: angular.identity
			}).success(function (data, status, headers, config) {
				if (data.data === "YES") {


					//window.location = "editPerfil.html?linkid=" + linkId;
					//$scope.disableall = false;
					//$scope.hideperfil = false;
					//return false;
					$scope.codigook = true;
					var myDivoutput = document.getElementById("output");
					myDivoutput.innerHTML = "<H6></H6>";
					$scope.codigoactivaciongood = codigoactivacion;
					disactiveFields(false);

					if (document.querySelectorAll('.codeActivation').length > 0) {
						for (var value = 0; value < document.querySelectorAll('.codeActivation').length; value++) {
							document.querySelectorAll('.codeActivation')[value].disabled = true;
						}
					}

				} else if (data.data === "INVALID CODE") {

					//$scope.disableall = true;
					//$scope.OpenModalActivarPerfil();
					//$scope.hideperfil = true;
					$scope.codigook = false;

					var myDivoutput = document.getElementById("output");
					myDivoutput.innerHTML = "<H6>Código de activación no valido, porfavor intente de nuevo</H6>";
					disactiveFields(true)
					setImageVisible("codigobadid", true);

					return false;

				} else if (data.data === "NOT FOUND") {
					var myDivoutput = document.getElementById("output");
					myDivoutput.innerHTML = "<H6>Perfil no encontrado</H6>";

					disactiveFields(true)
					setImageVisible("codigobadid", true);

					return false;
				}
			}).error(function (data, status, headers, config) {
				$scope.views = "0";
			});
		} else {
			$scope.codigook = false;
		}

	}

	function disactiveFields(isdisabled) {

		if (document.querySelectorAll('.activateusuario').length > 0)
		{
			for (var value = 0; value < document.querySelectorAll('.activateusuario').length; value++)
			{
				if (isdisabled)
				{
					document.querySelectorAll('.activateusuario')[value].disabled = true;
				}
				else
				{
					document.querySelectorAll('.activateusuario')[value].disabled = false;
				}
			}
			 
			if(isdisabled)
			{
				if (document.querySelectorAll('.codeActivation').length > 0)
					{
						for (var value = 0; value < document.querySelectorAll('.codeActivation').length; value++)
							{
								document.querySelectorAll('.codeActivation')[value].value = "";
							}
					}
			}
		}

	};

	disactiveFields(true);

	 
	function setImageVisible(id, visible) {
		var img = document.getElementById(id);
		img.style.visibility = (visible ? 'visible' : 'hidden');
	}
	setImageVisible("codigobadid", false);

	$scope.activateperfil = function ( user, pass, passconfirmation) {

		if ($scope.checkboxModel.value === "YES")
		{
			if (pass !== passconfirmation) {
				var myDivoutput = document.getElementById("output");
				myDivoutput.innerHTML = "<H6>Validacion de contraseñas no exitosa, Ingrese de nuevo, Gracias</H6>";

			} else {


				if ($scope.codigoactivaciongood !== "" && user !== undefined && pass !== undefined) {

					var data = new FormData();
					data.append('linkId', linkId);
					data.append('user', user);
					data.append('pass', pass);
					data.append('codigoactivacion', $scope.codigoactivaciongood);

					$http.post("../api/activateperfil/", data, {
						headers: { 'Content-Type': undefined },
						transformRequest: angular.identity
					}).success(function (data, status, headers, config) {
						if (data.data === "YES") {


							window.location = "editPerfil.html?linkid=" + linkId;
							$scope.disableall = false;
							$scope.hideperfil = false;
							return false;

						} else if (data.data === "INVALID CODE") {

							$scope.disableall = true;
							$scope.OpenModalActivarPerfil();
							$scope.hideperfil = true;

							var myDivoutput = document.getElementById("output");
							myDivoutput.innerHTML = "<H6>Código de activación no valido, porfavor intente de nuevo</H6>";

							return false;

						} else if (data.data === "NOT FOUND") {
							var myDivoutput = document.getElementById("output");
							myDivoutput.innerHTML = "<H6>Perfil no encontrado</H6>";

							return false;
						}
					}).error(function (data, status, headers, config) {
						$scope.views = "0";
					});
				}
				else {
					var myDivoutput = document.getElementById("output");
					myDivoutput.innerHTML = "<H6>Porfavor ingrese un usuario, contraseña y codigo de activación valido, gracias</H6>";
				}
			}
		}
		else {
			var myDivoutput = document.getElementById("output");
			myDivoutput.innerHTML = "<H6>Debe aceptar el aviso de privacidad para poder continuar, Gracias</H6>";
		}
	}

	$scope.getLinksFiltered = function (linkId) {
		$http.get("../api/getLinksFiltered/" + linkId).then(function (result) {
			if (result.data.length !== "") {
				$scope.Links = result.data;

				if ($scope.Links[0].activado === 'YES') {

					$scope.isactivado = true;
				} else {
					$scope.isactivado = false;
					$scope.activar();
				}
				
				$scope.getOS($scope.Links);

				$("#insertLink").html('<div>' + result.data[0].contenido + '</div>');

				var div = document.getElementById('codigoQR');
				while (div.firstChild) {
					div.removeChild(div.firstChild);
				}

				var miCodigoQR = new QRCode("codigoQR");
				miCodigoQR.makeCode(result.data[0].dynamiclink);

				if (result.data[0].ubicacionPerfil === "merida" || result.data[0].ubicacionPerfil === "Merida" || result.data[0].ubicacionPerfil === "Mérida") {
					$scope.isMerida = true;
				}

				$scope.carouselimgs();

				$scope.updateViews();
				
				$scope.Links[0].ubicacion1title.length > 0 ? $scope.ShowUbicacion1 = true : $scope.Links[0].ubicacion2title.length > 0 ? $scope.ShowUbicacion2 = true : $scope.ShowUbicacion3 = true;
			}
		});
	};
	
	$scope.GetServices = function () {
	$http.get("api/getServices/" + linkId).then(function (result) {
		if (result.data !== "") {
			$scope.services = result.data;
			
			if($scope.services.length >= 7)
			{
				$scope.ShowButtonMore = true;
			}
		}
	});
    };

	 $scope.GetServices();

	 $scope.GetLinksResaltados = function () {
		 $http.get("api/getLinksResaltados/" + linkId).then(function (result) {
			 if (result.data !== "") {
				 $scope.LinksResaltados = result.data;
			 }
		 });
	 };


	$scope.GetLinksResaltados();

	$scope.updateViews = function () {
		var data = new FormData();
		data.append('link', JSON.stringify($scope.Links[0]));

		$http.post("/api/saveviews/", data, {
			headers: { 'Content-Type': undefined },
			transformRequest: angular.identity
		}).success(function (data, status, headers, config) {
			$scope.views = data.data;
		}).error(function (data, status, headers, config) {
			$scope.views = "0";
		});
	};


	$scope.carouselimgs = function () {
		$http.get("api/getCarouselImagenes/" + linkId).then(function (result) {
			if (result.data.length > 0) {
				$scope.filesCarousel = result.data;
				$scope.showCarousel = true;
			}
			else {
				$scope.showCarousel = false;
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

	$scope.singin = function()
	{
		if ($scope.isactivado) {
			$scope.CloseModalActivarPerfil()
			window.location = "loginperfil.html?linkid=" + linkId;
		} else {
			$scope.CloseModalIniciarSesion()
			$scope.OpenModalActivarPerfil()
		}
	}

	$scope.OpenModalIniciarSesion = function () {
		$("#myModalIniciarSesion").modal();
		
	};

	$scope.CloseModalIniciarSesion = function () {
		$("#myModalIniciarSesion").modal('hide');
	};


$scope.OpenModalActivarPerfil = function () {
	$("#myModalActivarPerfil").modal({ backdrop: 'static', keyboard: false });
	};

	$scope.CloseModalActivarPerfil = function () {
		$("#myModalActivarPerfil").modal('hide');
	};



	$scope.sharelink = function (link, nombres, especialidad) {
		FB.ui({
			app_id: 2437128653190546,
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
		} else if (value === "facebook") {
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

	var modal = document.getElementById("myModal");

	// Get the button that opens the modal
	 var img = document.getElementById("myImgQR");

	 var img2 = document.getElementById("myImgQRIP");

	// Get the <span> element that closes the modal
	var span = document.getElementsByClassName("close")[0];

	// When the user clicks the button, open the modal 
	img.onclick = function () {
		modal.style.display = "block";
	 }

	 // When the user clicks the button, open the modal 
	 img2.onclick = function () {
		 modal.style.display = "block";
	 }

	// When the user clicks on <span> (x), close the modal
	span.onclick = function () {
		modal.style.display = "none";
	}

	// When the user clicks anywhere outside of the modal, close it
	window.onclick = function (event) {
		if (event.target === modal) {
			modal.style.display = "none";
		}
	}

	$scope.activar = function () {
		if (!$scope.isactivado) {
			$scope.CloseModalIniciarSesion()
			$scope.OpenModalActivarPerfil()
		}
	}

	$scope.getLinksFiltered(linkId);

	

	$scope.checkboxModel = {
		value: 'NO'
	};
 }]);

MevicaApp.config(function ($sceDelegateProvider) {
	$sceDelegateProvider.resourceUrlWhitelist([
		'self',
		'https://www.youtube.com/**'
	]);
});