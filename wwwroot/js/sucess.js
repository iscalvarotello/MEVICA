MevicaApp.controller('successCtrl', ['$scope', '$http', '$filter', '$window', function ($scope, $http, $filter, $window) {

	$scope.sessionId = "";
	$scope.email = "";
	$scope.skuid = "";

	$scope.enviarrCustom = function () {

		if (urlParams.has("session_id")) {
			$scope.sessionId = urlParams.get("session_id");
		}

		if (urlParams.has("email")) {
			$scope.email = urlParams.get("email");
		}

		if (urlParams.has("SKU")) {
			$scope.skuid = urlParams.get("SKU");
		}

		var data = new FormData();
		data.append('email', $scope.email);
		data.append('producto', $scope.skuid);

		$http.post("/api/sendEmailCustomer/", data, {
			headers: { 'Content-Type': undefined },
			transformRequest: angular.identity
		}).success(function (data, status, headers, config) {
			alert(data.data, data.success);
		}).error(function (data, status, headers, config) {
			alert(data.data, data.success);
		});
	};

	//$scope.enviarrCustom();
}]);