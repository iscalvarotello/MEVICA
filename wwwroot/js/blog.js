MevicaApp.controller('blogCtrl', ['$scope', '$http', '$filter', '$window', function ($scope, $http, $filter, $window) {

	$scope.Blogs = [];

	
	$scope.getBlogs = function () {
		$http.get("api/getBlogs").then(function (result) {
			if (result.data !== "") {
				$scope.Blogs = result.data;
			}
		});
	};

	$scope.getBlogs();


	$scope.enviarContacto = function () {

		var data = new FormData();

		data.append('email', $scope.contactoemail);
		data.append('nombre', $scope.nombre);
		data.append('asunto', $scope.asunto);
		data.append('mensaje', $scope.mensaje);

		$http.post("/api/sendEmailContact/", data, {
			headers: { 'Content-Type': undefined },
			transformRequest: angular.identity
		}).success(function (data, status, headers, config) {
			alert(data.data, data.success);
		}).error(function (data, status, headers, config) {
			alert(data.data, data.success);
		});
	};

}]);