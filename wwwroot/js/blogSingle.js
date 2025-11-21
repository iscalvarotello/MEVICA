MevicaApp.controller('blogSingleCtrl', ['$scope', '$http', '$filter', '$window', function ($scope, $http, $filter, $window) {

	$scope.Blogs = [];

	function getUrlVars() {
		var vars = {};
		var parts = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function (m, key, value) {
			vars[key] = value;
		});
		return vars;
	}

	var blogId = getUrlVars()["blogid"];
	console.log("Blog_id :" + blogId);

	$scope.getBlogsFiltered = function (blogId) {
		$http.get("../api/getBlogsFiltered/" + blogId).then(function (result) {
			if (result.data !== "") {
				$scope.Blogs = result.data;

				$("#insertBlog").html('<div>' + result.data[0].contenido + '</div>');
			}
		});
	};

	$scope.Share = function (link, title , imgLink) {

		if (navigator.share) {
			navigator.share({
				url: link
			})
				.then(() => console.log('Successful share'))
				.catch((error) => console.log('Error sharing', error));
		}
	};

	$scope.getBlogsFiltered(blogId);

}]);