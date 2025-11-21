MevicaApp.controller('loginperfilctrl', ['$scope', '$http', '$filter', '$window', function ($scope, $http, $filter, $window) {

	$scope.MaxLinkID = "";
	$scope.Links = [];
	$scope.Locations = ["test1", "test2"];
	$scope.LocDB = [];
	$scope.nuevoLink = [];
	$scope.isNewLink = false;
	$scope.isEditLink = false;
	$scope.names = ["Emil", "Tobias", "Linus"];
	$scope.UbicacionSeleccionada = "";
	$scope.myFile = "";
	$scope.filesCarouselToDelete = [];
	$scope.url1 = "";
	$scope.url2 = "";
	$scope.isPortada = true;
	$scope.disableall = true;
	$scope.isactivado = false;
	$scope.hideperfil = true;
	$scope.red = "";
	//$scope.isHaveImage = false;

	$scope.checkSessionOn = function () {
		$http.get("../api/perfillogincheckuser/").then(function (result)
		{
			if (result.data !== "") {

				if (result.data.toString().includes("miperfil.html"))
				{
					window.location = result.data.toString();
					return false;

				} else if (result.data.toString() === "NO ACTIVADO")
				{
					var myDivoutput = document.getElementById("outputinicio");
					myDivoutput.innerHTML = "<H1>Activa tu perfil para poder editarlo. Gracias</H1>";
					return false;
				}
				else if (result.data.toString() === "LOGIN")
				{
					$scope.OpenModalIniciarSesion();
					return false;
				}
				else if (result.data.toString() === "NOT FOUND")
				{
					$scope.OpenModalIniciarSesion();
					var myDivoutput = document.getElementById("outputinicio");
					myDivoutput.innerHTML = "<H6>Usuario o Contraseña Invalido, porfavor intente de nuevo</H6>";

					return false;
				}
			}
		});
	}

	$scope.recuperarcontra = function (correo) {

		$http.get("../api/recuperarcontra/" + correo).then(function (result) {
			if (result.data.toString() === "Success") {
				var myDivoutput = document.getElementById("outputiniciocontra");
				myDivoutput.innerHTML = "<H6>Correo enviado exitosamente</H6>";

				return false;
			} else if (result.data.toString() === "NOT FOUND") {
				var myDivoutput = document.getElementById("outputiniciocontra");
				myDivoutput.innerHTML = "<H6>Correo no válido, intente con otro. Gracias</H6>";
				return false;
			} else if (result.data.toString() === "Error") {
				var myDivoutput = document.getElementById("outputiniciocontra");
				myDivoutput.innerHTML = "<H6>No se puede recuperar la contraseña, porfavor contacte al administrador. Gracias</H6>";
				return false;
			}
		});
	}

	$scope.checkSessionOn();

	$scope.loginperfildirecto = function (user, pass) {

		if (user !== undefined && pass !== undefined) {

			var data = new FormData();
			data.append('user', user);
			data.append('pass', pass);

			$http.post("../api/loginperfildirecto/", data, {
				headers: { 'Content-Type': undefined },
				transformRequest: angular.identity
			}).success(function (data, status, headers, config) {
				if (data.data !== "" && data.data !== "NO ACTIVADO" && data.data !== "NOT" && data.data !== "NOT FOUND") {

					window.location = "editPerfil.html?linkid=" + data.data;
					return false;

				} else if (data.data === "NO ACTIVADO") {
					var myDivoutput = document.getElementById("outputinicio");
					myDivoutput.innerHTML = "<H1>Activa tu perfil para poder editarlo. Gracias</H1>";
					return false;

				} else if (data.data === "NOT") {
					var myDivoutput = document.getElementById("outputinicio");
					myDivoutput.innerHTML = "<H6>Usuario o Contraseña Invalido, porfavor intente de nuevo</H6>";

					return false;

				} else if (data.data === "NOT FOUND") {

					var myDivoutput = document.getElementById("outputinicio");
					myDivoutput.innerHTML = "<H6>Usuario o Contraseña Invalido, porfavor intente de nuevo</H6>";

					return false;
				}
			}).error(function (data, status, headers, config) {
				$scope.views = "0";
			});
		} else {
			var myDivoutput = document.getElementById("outputinicio");
			myDivoutput.innerHTML = "<H6>Porfavor ingrese un usuario y contraseña valido para continuar, Gracias </H6>";
		}
	}


	$scope.OpenModalRecuperarContra = function () {
		$("#myModalRecuperarContra").modal();
	};


	$scope.CloseModalRecuperarContra = function () {
		$("#myModalRecuperarContra").modal('hide');
	};

	$scope.OpenModalUbicacion1 = function () {
		$("#myModalUbicacion1").modal();

	};

	$scope.OpenModalUbicacion2 = function () {
		$("#myModalUbicacion2").modal();

	};

	$scope.OpenModalUbicacion3 = function () {
		$("#myModalUbicacion3").modal();

	};


	$scope.OpenModalIniciarSesion = function () {
		$("#myModalIniciarSesion").modal();
	};

	$scope.CloseModalIniciarSesion = function () {
		$("#myModalIniciarSesion").modal('hide');
	};

	$scope.OpenModalActivarPerfil = function () {
		$("#myModalActivarPerfil").modal();
	};

	$scope.CloseModalActivarPerfil = function () {
		$("#myModalActivarPerfil").modal('hide');
	};

	$scope.CloseModalRed = function () {
		$("#myModalEditRedesSociales").modal('hide');
	};



}]);



