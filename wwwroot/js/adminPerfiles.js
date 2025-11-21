MevicaApp.controller('editLinkCtrl', ['$scope', '$http', '$filter', '$window', '$location', function ($scope, $http, $filter, $window, $location) {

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
	//$scope.isHaveImage = false;

	$scope.clean = function () {
		$scope.files22 = [];
		$scope.cvsfile = [];
		$scope.files = [];
	};

	$scope.getLinks = function () {
		$http.get("api/getLinks").then(function (result) {
			if (result.data !== "") {
				$scope.Links = result.data;
				$scope.MaxLinkID = result.data[result.data.length - 1].ID + 1;

				//alert("Max id: " + $scope.MaxLinkID);
				
			}
		});
	};
	
	$scope.getLocations = function () {
		$http.get("api/getLocations").then(function (result) {
			if (result.data !== "") {
				$scope.LocDB = result.data;
				$scope.refreshSelect();
				//alert($scope.Locations);
			}
		});
	};

	$scope.refreshSelect = function () {
		$scope.Locations = $scope.LocDB;
		$scope.Locations.push('todos');
		//$scope.UbicacionSeleccionada = $scope.Locations[0];
	};

	/*$scope.filterTable = function (column, value) {
		$http.get("api/getFilteredData/"+ column + "/" + value).then(function (result) {
			if (result.data !== "") {
				$scope.Links = result.data;
				//$scope.refreshSelect();
			}
		});
	};*/



	$scope.getLinks();

	$scope.getLocations();

	$scope.addNewLink = function () {
		$scope.isEditLink = false;
		$scope.isagregarimagen = false; 
		$scope.files22 = [];
		$scope.cvsfile = [];
		$scope.Links.splice(0, 0, {
			'nombres': "",
			'apellidoMaterno': "",
			'apellidoPaterno': "",
			'especialidad': "",
			'linkMevica': "",
			'facebook': "",
			'instagram': "",
			'whatsapp': "",
			'correo': "",
			'paginaWeb': "",
			'imagen': "mevica.jpg",
			'dynamiclink': "https://localhost:44325/miperfil.html?linkid=" + $scope.MaxLinkID,
			'ubicacionPerfil': $scope.UbicacionSeleccionada,
			'enable': true
		});

		$scope.isNewLink = true;

		$scope.nuevoLink = $scope.Links[0];

		var div = document.getElementById('codigoQR');
		while (div.firstChild) {
			div.removeChild(div.firstChild);
		}

		var miCodigoQR = new QRCode("codigoQR");
		miCodigoQR.makeCode($scope.nuevoLink.dynamiclink);

		$scope.myFile = [];
		$scope.myCv = [];
		document.getElementById("myFileField").value = "";
		document.getElementById("myFileFieldcv").value = "";
	};

	$scope.saveLinkCarousel = function (link ) {

		var data = new FormData();

		for (var i in $scope.files) {
			data.append($scope.files[i].name, $scope.files[i]._file);
		}

		link.url1 = $scope.url1;
		link.url2 = $scope.url2;

		data.append("delete", angular.toJson($scope.filesCarouselToDelete));
		data.append('linkurl', JSON.stringify(link));

		$http.post("/api/saveLinkCarousel/" + link.ID, data, {
			headers: { 'Content-Type': undefined },
			transformRequest: angular.identity
		}).success(function (data, status, headers, config) {
			alert(data.data, data.success);
			$scope.getLinks();
			$scope.isEditLink = false;
			$scope.isNewLink = false;
			$scope.isagregarimagen = false;
		}).error(function (data, status, headers, config) {
			alert(data.data, data.success);
		});
		
	};

	$scope.addCarousel = function (link) {
		
		$scope.url1 = "";
		$scope.url2 = "";
		$scope.isEditLink = true;
		$scope.isagregarimagen = true;
		$scope.isNewLink = false;
		link.enable = true;
		$scope.nuevoLink = link;
		$scope.clean();
		$scope.filesCarouselToDelete = [];
		$scope.files = [];
		document.getElementById("myFileCarousel").value = "";
		
		$http.get("api/getCarouselImagenes/" + link.ID).then(function (result) {
			if (result.data !== "") {
				$scope.filesCarousel = result.data;

				var result1 = Object.values($scope.filesCarousel).filter(function (item) {
					if (item !== null) {
						return item.IMAGEN === null;
					}
				});

				if (result1 !== undefined) {

					if (result1.length > 0) {
						$scope.url1 = result1[0].URL1;
					};

					if (result1.length > 1) {
						$scope.url2 = result1[1].URL1;
					};
				}
			}
		});
	};

	$scope.eliminarimagenedit = function (file) {

		$scope.filesCarouselToDelete.push(file);

		var index = $scope.filesCarousel.indexOf(file);
		if (index > -1) {
			$scope.filesCarousel.splice(index, 1);
		}
	};

	/*var miCodigoQR = new QRCode("codigoQR");
	miCodigoQR.makeCode($scope.nuevoLink.dynamiclink); $("#linkmain").bind("keyup keydown change", function () {

		var cadena = $("#linkmain").val();
		if (cadena == "") {
			//alert("Ingresa un texto");
			$("#linkmain").focus();
		} else {
			$("#descargarCodigo").css("display", "inline-block");
			miCodigoQR.makeCode(cadena);
		}

	});*/


	$scope.deletecv = function (link) {
		$scope.delcv = true;
		link.cv = '';
		$scope.myCv = [];
		alert("CV eliminado");

	
		document.getElementById("myFileFieldcv").value = "";
		
	};

	$scope.deleteimage = function (link) {
		$scope.delimg = true;
		link.image = '';
		$scope.myFile = [];
		alert("Imagen eliminada");
		document.getElementById("myFileField").value = "";
		document.getElementById("avatar").src = "../temp/link/mevica.jpg"		
	};

	$scope.cancelEditCarousel = function () {
		//link.enable = false;
		$scope.isEditLink = false;
		$scope.isNewLink = false;
		$scope.getLinks();
		$scope.clean();
		$scope.isagregarimagen = false;
	};	
	
	$scope.saveLink = function (link) {
		if (link.ubicacionPerfil !== "") {

			
			var data = new FormData();

			if (!$scope.isagregarimagen) {

				if ($scope.myFile !== undefined) {
					if ($scope.myFile.length !== 0) {
						data.append('image', $scope.myFile.name);
						data.append($scope.myFile.name, $scope.myFile);

						if ($scope.myFile.name !== undefined) {
							$scope.delimg = false;
						}
					}
				}

				if ($scope.myCv !== undefined) {
					if ($scope.myCv.length !== 0) {
						data.append('cv', $scope.myCv.name);
						data.append($scope.myCv.name, $scope.myCv);

						if ($scope.myCv.name !== undefined) {
							$scope.delcv = false;
						}
					}
				}

				if ($scope.delcv && $scope.myCv.name === undefined) {
					link.cv = "";
				}


				if ($scope.delimg && $scope.myFile.name === undefined) {
					link.imagen = "";
				}
			}


			/*if ($scope.delcv && $scope.myCv.name === undefined) {
				link.cv = "";
			}*/


			/*if ($scope.delimg && $scope.myFile.name === undefined) {
				link.imagen = "";
			}*/
		

			data.append('link', JSON.stringify(link));
			data.append('isEditLink', $scope.isEditLink);

			$http.post("/api/saveLink/", data, {
				headers: { 'Content-Type': undefined },
				transformRequest: angular.identity
			}).success(function (data, status, headers, config) {
				alert(data.data, data.success);
				$scope.getLinks();
				$scope.isEditLink = false;
				$scope.isNewLink = false;
			}).error(function (data, status, headers, config) {
				alert(data.data, data.success);
			});
		}
		else {
			alert("Por favor ingresa todos los valores", "warning");
		}


		$scope.delcv = false;
		$scope.delimg = false;
	};

	$scope.deleteLink = function (link) {
		var data = new FormData();
		data.append('link', JSON.stringify(link));

		$http.post("/api/deleteLink/", data, {
			headers: { 'Content-Type': undefined },
			transformRequest: angular.identity
		}).success(function (data, status, headers, config) {
			alert(data.data, data.success);
			$scope.getLinks();
			$scope.isEditLink = false;
			$scope.isNewLink = false;
		}).error(function (data, status, headers, config) {
			alert(data.data, data.success);
			$scope.isEditLink = false;
			$scope.isNewLink = false;
		});
	};

	$scope.cancelEditLink = function (link) {
		link.enable = false;
		$scope.isEditLink = false;
		$scope.isNewLink = false;
		$scope.getLinks();
		$scope.clean();
	};

	// $scope.$watch('isEditLink', function(newValue, oldValue) {
        // if (newValue !== oldValue) {			
			// if(!$scope.isHaveImage)
			// {
				// document.getElementById("avatar").src = "../temp/link/mevica.jpg"
			// }
        // }
    // });

	$scope.editLink = function (link) {
		$scope.myFile = [];
		$scope.myCv = [];
		document.getElementById("myFileField").value = "";
		document.getElementById("myFileFieldcv").value = "";
		$scope.files22 = [];
		$scope.cvsfile = [];
		$scope.isEditLink = true;
		$scope.isNewLink = false;
		link.enable = true;
		
		if(link.imagen == "")
		{
			link.imagen = "mevica.jpg";
		}
		
		$scope.nuevoLink = link;
		$scope.clean();

		var div = document.getElementById('codigoQR');
		while (div.firstChild) {
			div.removeChild(div.firstChild);
		}
		var miCodigoQR = new QRCode("codigoQR");
		miCodigoQR.makeCode($scope.nuevoLink.dynamiclink);
				
		//$scope.isHaveImage = link.imagen !== "" ? true : false;
	};

	$scope.clean();
	
	$scope.eliminarimagen = function (file) {

	var index = $scope.files.indexOf(file);
	if (index > -1) {
		$scope.files.splice(index, 1);
	}

	};

	$scope.redirectPerfil = function (linkId) {
		var protocolurl = $location.protocol();
		var hosturl = $location.host();
		var porturl = $location.port();

		if (porturl !== '' || porturl !== undefined)
		{
			var urlperfil = protocolurl + "://" + hosturl + ":" + porturl + "/editperfil.html?linkid=" + linkId+"&idadmev=5021" ;

		} else {

			var urlperfil = protocolurl + "://" + hosturl + "/editperfil.html?linkid=" + linkId + "&idadmev=5021" ;
		}
		$window.open(urlperfil, '_blank');
	};

}]);

MevicaApp.directive('ngConfirmClick', [
	function () {
		return {
			link: function (scope, element, attr) {
				var msg = attr.ngConfirmClick || "Are you sure?";
				var clickAction = attr.confirmedClick;
				element.bind('click', function (event) {
					if (window.confirm(msg)) {
						scope.$eval(clickAction);
					}
				});
			}
		};
	}]);



MevicaApp.directive('demoFileModel', function ($parse) {
	return {
		restrict: 'A', //the directive can be used as an attribute only

		/*
		 link is a function that defines functionality of directive
		 scope: scope associated with the element
		 element: element on which this directive used
		 attrs: key value pair of element attributes
		 */
		link: function (scope, element, attrs) {
			var model = $parse(attrs.demoFileModel),
				modelSetter = model.assign; //define a setter for demoFileModel

			//Bind change event on the element
			element.bind('change', function () {
				//Call apply on scope, it checks for value changes and reflect them on UI
				scope.$apply(function () {
					//set the model value
					
					modelSetter(scope, element[0].files[0]);
				});
			});
		}
	};
});

MevicaApp.directive('cvModel', function ($parse) {
	return {
		restrict: 'A', //the directive can be used as an attribute only

		/*
		 link is a function that defines functionality of directive
		 scope: scope associated with the element
		 element: element on which this directive used
		 attrs: key value pair of element attributes
		 */
		link: function (scope, element, attrs) {
			var model = $parse(attrs.cvModel),
				modelSetter = model.assign; //define a setter for demoFileModel

			//Bind change event on the element
			element.bind('change', function () {
				//Call apply on scope, it checks for value changes and reflect them on UI
				scope.$apply(function () {
					//set the model value
					
					modelSetter(scope, element[0].files[0]);
				});
			});
		}
	};
});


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

					values = [];
					
				});
            });
        }
    };
}]);

