MevicaApp.controller('registroCtrl', ['$scope', '$http', '$filter', '$window', function ($scope, $http, $filter, $window) {
	$scope.agregarRegistro = true;
	$scope.otradireccion = false;
	$scope.mostrarPagoEmail = false;
	$scope.Success = false;
	$scope.CHECK_SESSION_ID = "";

	$scope.showDiv1 = true;
	$scope.files = [];

	
	$scope.mostrarDivsInfo = function (divID) {

		if (divID === "mostrarRegistro") {
			$scope.showDiv1 = true;
			$scope.showDiv2 = false;
			$scope.showDiv3 = false;
			$scope.showDiv4 = false;
			$scope.showDiv5 = false;
			$scope.agregarRegistro = false;
			$scope.showProgressbar = true;
			$scope.mostrarPagoEmail = false;

			$scope.progressbar = 'width: 25%';
		} 

		if (divID === "mostrarOpcionesPago") {
			$scope.showDiv1 = false;
			$scope.showDiv2 = false;
			$scope.showDiv3 = false;
			$scope.showDiv4 = false;
			$scope.showDiv5 = false;
			$scope.agregarRegistro = false;
			$scope.showProgressbar = false;
			$scope.mostrarPagoEmail = false;
			$scope.mostrarOpcionesPago = true;
		}

		if (divID === "mostrarPagoEmail") {
			$scope.showDiv1 = false;
			$scope.showDiv2 = false;
			$scope.showDiv3 = false;
			$scope.showDiv4 = false;
			$scope.showDiv5 = false;
			$scope.agregarRegistro = false;
			$scope.showProgressbar = false;
			$scope.mostrarPagoEmail = true;
			$scope.mostrarOpcionesPago = false;
		}

		if (divID === "Info1") {
			$scope.showDiv1 = false;
			$scope.showDiv2 = true;
			$scope.showDiv3 = false;
			$scope.showDiv4 = false;
			$scope.showDiv5 = false;
			$scope.agregarRegistro = false;
			$scope.showProgressbar = true;
			$scope.mostrarPagoEmail = false;
			$scope.mostrarOpcionesPago = false;

			$scope.progressbar = 'width: 45%';
		} 

		if (divID === "Info2") {
			$scope.showDiv1 = false;
			$scope.showDiv2 = false;
			$scope.showDiv3 = true;
			$scope.showDiv4 = false;
			$scope.showDiv5 = false;
			$scope.agregarRegistro = false;
			$scope.showProgressbar = true;
			$scope.mostrarPagoEmail = false;
			$scope.mostrarOpcionesPago = false;

			$scope.progressbar = 'width: 65%';
		} 

		if (divID === "Info3") {
			$scope.showDiv1 = false;
			$scope.showDiv2 = false;
			$scope.showDiv3 = false;
			$scope.showDiv4 = true;
			$scope.showDiv5 = false;
			$scope.agregarRegistro = false;
			$scope.showProgressbar = true;
			$scope.mostrarPagoEmail = false;
			$scope.mostrarOpcionesPago = false;

			$scope.progressbar = 'width: 80%';
		}

		if (divID === "Info4") {
			$scope.showDiv1 = false;
			$scope.showDiv2 = false;
			$scope.showDiv3 = false;
			$scope.showDiv4 = false;
			$scope.showDiv5 = true;
			$scope.agregarRegistro = false;
			$scope.showProgressbar = true;
			$scope.mostrarPagoEmail = false;
			$scope.mostrarOpcionesPago = false;

			$scope.progressbar = 'width: 100%';
		}

		if (divID === "Info5") {
			$scope.siguientedisabled = true;
			$scope.agregarRegistro = false;
			$scope.showProgressbar = true;
			$scope.mostrarPagoEmail = false;
			$scope.mostrarOpcionesPago = false;
			$scope.progressbar = 'width: 100%';
		}
	};

	$scope.mostrarDivsInfoAnt = function (divID) {
		
		if (divID === "Info2") {
			$scope.showDiv1 = true;
			$scope.showDiv2 = false;
			$scope.showDiv3 = false;
			$scope.showDiv4 = false;
			$scope.showDiv5 = false;
			$scope.progressbar = 'width: 25%';
		}

		if (divID === "Info3") {
			$scope.showDiv1 = false;
			$scope.showDiv2 = true;
			$scope.showDiv3 = false;
			$scope.showDiv4 = false;
			$scope.showDiv5 = false;
			$scope.progressbar = 'width: 45%';
		}

		if (divID === "Info4") {
			$scope.showDiv1 = false;
			$scope.showDiv2 = false;
			$scope.showDiv3 = true;
			$scope.showDiv4 = false;
			$scope.showDiv5 = false;

			$scope.progressbar = 'width: 65%';
		}

		if (divID === "Info5") {
			$scope.showDiv1 = false;
			$scope.showDiv2 = false;
			$scope.showDiv3 = false;
			$scope.showDiv4 = true;
			$scope.showDiv5 = false;

			$scope.progressbar = 'width: 80%';
		}
	};

	$scope.CustomAlert = function (msg, type) {
		
		$("#result").html('<H2>'+ msg+ '</H2>');
	};

	$scope.enviar = function () {

		$scope.showProgressbar = false;

		if ($scope.nombre_completo === "" || $scope.nombre_completo === undefined || $scope.emails === "" || $scope.emails === undefined)
		{
			alert('Porfavor ingrese su nombre y email, Gracias');
		} else {

			var data = new FormData();
			data.append('nombre_completo', $scope.nombre_completo);
			data.append('especialidad', $scope.especialidad);
			data.append('descripcion', $scope.descripcion);
			data.append('emails', $scope.emails);
			data.append('otrosemails', $scope.emails); 
			data.append('nombre_clinica1', $scope.nombre_clinica1);
			data.append('direccion_clinica1', $scope.direccion_clinica1);
			data.append('telefono_clinica1', $scope.telefono_clinica1);
			data.append('horarios_clinica1', $scope.horarios_clinica1);
			data.append('nombre_clinica2', $scope.nombre_clinica2);
			data.append('direccion_clinica2', $scope.direccion_clinica2);
			data.append('telefono_clinica2', $scope.telefono_clinica2);
			data.append('horarios_clinica2', $scope.horarios_clinica2);
			data.append('nombre_clinica3', $scope.nombre_clinica3);
			data.append('direccion_clinica3', $scope.direccion_clinica3);
			data.append('telefono_clinica3', $scope.telefono_clinica3);
			data.append('horarios_clinica3', $scope.horarios_clinica3);
			data.append('facebook', $scope.facebook);
			data.append('instagram', $scope.instagram);
			data.append('otra_red', $scope.otra_red);
			data.append('paginaweb', $scope.paginaweb);
			data.append('servicios', $scope.servicios);
			data.append('enfermedadestratadas', $scope.enfermedadestratadas);
			data.append('celular', $scope.celular);
			data.append('comentario', $scope.comentario);



			for (var i in $scope.files) {
				data.append($scope.files[i].name, $scope.files[i]._file);
			}

			$http.post("/api/sendEmailInfo/", data, {
				headers: { 'Content-Type': undefined },
				transformRequest: angular.identity
			}).success(function (data, status, headers, config) {
				$scope.CustomAlert(data.data, data.success);
				$scope.showDiv1 = false;
				$scope.showDiv2 = false;
				$scope.showDiv3 = false;
				$scope.showDiv4 = false;
				$scope.showDiv5 = false;
				$scope.showDivResult = true;

			}).error(function (data, status, headers, config) {
				$scope.CustomAlert(data.data, data.success);

				$scope.showDiv1 = false;
				$scope.showDiv2 = false;
				$scope.showDiv3 = false;
				$scope.showDiv4 = false;
				$scope.showDiv5 = true;
				$scope.showDivResult = false;
			});


			$scope.clean();
		}

	};

	$scope.enviarrCustom = function () {

			var data = new FormData();
			data.append('email', $scope.emails);

			$http.post("/api/sendEmailCustomer/", data, {
				headers: { 'Content-Type': undefined },
				transformRequest: angular.identity
			}).success(function (data, status, headers, config) {
				$scope.CustomAlert(data.data, data.success);
			}).error(function (data, status, headers, config) {
				$scope.CustomAlert(data.data, data.success);
			});


			$scope.clean();
		};



	$scope.clean = function () {
		$scope.files = [];
		$scope.nombre_completo = "";
	};

	$scope.getDoctor = function () {

		if ($scope.emails === "" || $scope.emails === undefined) {
			alert('Ingrese un email para continuar');
		}
		else
		{
			if (ValidateEmail($scope.emails)) {
				var PUBLISHABLE_KEY = "pk_test_7CAsgWGwCb8zoO8KjGdAtBan004dHvPB1g";
				var stripe = Stripe(PUBLISHABLE_KEY);

				// Replace with the domain you want your users to be redirected back to after payment
				var DOMAIN = 'https://localhost:44325';
				// Replace with a SKU for your own product (created either in the Stripe Dashboard or with the API)
				var SKU_ID = "sku_GhtSGAk2XX2NTI";
				var email = $scope.emails;

				if (PUBLISHABLE_KEY === "pk_1234") {
					console.log(
						"Replace the hardcoded publishable key with your own publishable key: https://dashboard.stripe.com/test/apikeys"
					);
				}

				if (SKU_ID === "sku_1234") {
					console.log(
						"Replace the hardcoded SKU ID with your own SKU: https://stripe.com/docs/api/skus"
					);
				}

				// Handle any errors from Checkout
				var handleResult = function (result) {
					if (result.error) {
						var displayError = document.getElementById("error-message");
						displayError.textContent = result.error.message;
					}
				};

				// Make the call to Stripe.js to redirect to the checkout page
				// with the current quantity
				stripe
					.redirectToCheckout({
						customerEmail: email,
						billingAddressCollection: 'required',
						items: [{ sku: SKU_ID, quantity: 1 }],
						successUrl:
							DOMAIN + "/success.html?session_id={CHECKOUT_SESSION_ID}&email=" + email + "&SKU=" + SKU_ID,
						cancelUrl:
							DOMAIN + "/canceled.html"
					})
					.then(handleResult);
			}
			else {
				alert('Porfavor, Ingrese un email valido.');
			}
		}
		
	};

	function ValidateEmail(mail) {
		if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(mail)) {
			return true;
		}
		else {
			return false;
		}
	}

}]);

MevicaApp.directive('ngFileModel', ['$parse', function ($parse) {
	return {
		restrict: 'A',
		link: function (scope, element, attrs) {
			var model = $parse(attrs.ngFileModel);
			var isMultiple = attrs.multiple;
			var modelSetter = model.assign;
			var values = [];
			element.bind('change', function () {

				angular.forEach(element[0].files, function (item) {
					var value = {
						// File Name 
						name: item.name,
						//File Size 
						size: item.size,
						//File URL to view 
						url: URL.createObjectURL(item),
						// File Input Value 
						_file: item
					};
					values.push(value);
				});
				scope.$apply(function () {
					if (isMultiple) {
						modelSetter(scope, values);
					} else {
						modelSetter(scope, values[0]);
					}
				});
			});
		}
	};
}]);