MevicaApp.controller('editLinkCtrl', ['$scope', '$http', '$filter', '$window', function ($scope, $http, $filter, $window, $sce) {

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
	$scope.isagregarimagen = false;
	$scope.numeroubicaciones = 0;
	$scope.myFile = [];
    $scope.myCv = [];
    $scope.myArchivo = [];
    $scope.myCv2 = [];
    $scope.services = [];
    $scope.linkResaltadoEdit = {};
    $scope.LinksResaltados = [];
    $scope.showcedulas = false;
    $scope.random = (new Date()).getTime();
	//$scope.cvupload = [];
	//document.getElementById("myFileField").value = "";
	//document.getElementById("myFileFieldcv").value = "";
	//$scope.isHaveImage = false;

    $scope.getIframeSrc = function (linkID) {
        return ('lib/imagepickerprod/index.html?linkid=' + linkID);
    };

    $scope.paises = [
        {
            "code": "+7 840",
            "name": "Abkhazia"
        },
        {
            "code": "+93",
            "name": "Afghanistan"
        },
        {
            "code": "+355",
            "name": "Albania"
        },
        {
            "code": "+213",
            "name": "Algeria"
        },
        {
            "code": "+1 684",
            "name": "American Samoa"
        },
        {
            "code": "+376",
            "name": "Andorra"
        },
        {
            "code": "+244",
            "name": "Angola"
        },
        {
            "code": "+1 264",
            "name": "Anguilla"
        },
        {
            "code": "+1 268",
            "name": "Antigua and Barbuda"
        },
        {
            "code": "+54",
            "name": "Argentina"
        },
        {
            "code": "+374",
            "name": "Armenia"
        },
        {
            "code": "+297",
            "name": "Aruba"
        },
        {
            "code": "+247",
            "name": "Ascension"
        },
        {
            "code": "+61",
            "name": "Australia"
        },
        {
            "code": "+672",
            "name": "Australian External Territories"
        },
        {
            "code": "+43",
            "name": "Austria"
        },
        {
            "code": "+994",
            "name": "Azerbaijan"
        },
        {
            "code": "+1 242",
            "name": "Bahamas"
        },
        {
            "code": "+973",
            "name": "Bahrain"
        },
        {
            "code": "+880",
            "name": "Bangladesh"
        },
        {
            "code": "+1 246",
            "name": "Barbados"
        },
        {
            "code": "+1 268",
            "name": "Barbuda"
        },
        {
            "code": "+375",
            "name": "Belarus"
        },
        {
            "code": "+32",
            "name": "Belgium"
        },
        {
            "code": "+501",
            "name": "Belize"
        },
        {
            "code": "+229",
            "name": "Benin"
        },
        {
            "code": "+1 441",
            "name": "Bermuda"
        },
        {
            "code": "+975",
            "name": "Bhutan"
        },
        {
            "code": "+591",
            "name": "Bolivia"
        },
        {
            "code": "+387",
            "name": "Bosnia and Herzegovina"
        },
        {
            "code": "+267",
            "name": "Botswana"
        },
        {
            "code": "+55",
            "name": "Brazil"
        },
        {
            "code": "+246",
            "name": "British Indian Ocean Territory"
        },
        {
            "code": "+1 284",
            "name": "British Virgin Islands"
        },
        {
            "code": "+673",
            "name": "Brunei"
        },
        {
            "code": "+359",
            "name": "Bulgaria"
        },
        {
            "code": "+226",
            "name": "Burkina Faso"
        },
        {
            "code": "+257",
            "name": "Burundi"
        },
        {
            "code": "+855",
            "name": "Cambodia"
        },
        {
            "code": "+237",
            "name": "Cameroon"
        },
        {
            "code": "+1",
            "name": "Canada"
        },
        {
            "code": "+238",
            "name": "Cape Verde"
        },
        {
            "code": "+ 345",
            "name": "Cayman Islands"
        },
        {
            "code": "+236",
            "name": "Central African Republic"
        },
        {
            "code": "+235",
            "name": "Chad"
        },
        {
            "code": "+56",
            "name": "Chile"
        },
        {
            "code": "+86",
            "name": "China"
        },
        {
            "code": "+61",
            "name": "Christmas Island"
        },
        {
            "code": "+61",
            "name": "Cocos-Keeling Islands"
        },
        {
            "code": "+57",
            "name": "Colombia"
        },
        {
            "code": "+269",
            "name": "Comoros"
        },
        {
            "code": "+242",
            "name": "Congo"
        },
        {
            "code": "+243",
            "name": "Congo, Dem. Rep. of (Zaire)"
        },
        {
            "code": "+682",
            "name": "Cook Islands"
        },
        {
            "code": "+506",
            "name": "Costa Rica"
        },
        {
            "code": "+385",
            "name": "Croatia"
        },
        {
            "code": "+53",
            "name": "Cuba"
        },
        {
            "code": "+599",
            "name": "Curacao"
        },
        {
            "code": "+537",
            "name": "Cyprus"
        },
        {
            "code": "+420",
            "name": "Czech Republic"
        },
        {
            "code": "+45",
            "name": "Denmark"
        },
        {
            "code": "+246",
            "name": "Diego Garcia"
        },
        {
            "code": "+253",
            "name": "Djibouti"
        },
        {
            "code": "+1 767",
            "name": "Dominica"
        },
        {
            "code": "+1 809",
            "name": "Dominican Republic"
        },
        {
            "code": "+670",
            "name": "East Timor"
        },
        {
            "code": "+56",
            "name": "Easter Island"
        },
        {
            "code": "+593",
            "name": "Ecuador"
        },
        {
            "code": "+20",
            "name": "Egypt"
        },
        {
            "code": "+503",
            "name": "El Salvador"
        },
        {
            "code": "+240",
            "name": "Equatorial Guinea"
        },
        {
            "code": "+291",
            "name": "Eritrea"
        },
        {
            "code": "+372",
            "name": "Estonia"
        },
        {
            "code": "+251",
            "name": "Ethiopia"
        },
        {
            "code": "+500",
            "name": "Falkland Islands"
        },
        {
            "code": "+298",
            "name": "Faroe Islands"
        },
        {
            "code": "+679",
            "name": "Fiji"
        },
        {
            "code": "+358",
            "name": "Finland"
        },
        {
            "code": "+33",
            "name": "France"
        },
        {
            "code": "+596",
            "name": "French Antilles"
        },
        {
            "code": "+594",
            "name": "French Guiana"
        },
        {
            "code": "+689",
            "name": "French Polynesia"
        },
        {
            "code": "+241",
            "name": "Gabon"
        },
        {
            "code": "+220",
            "name": "Gambia"
        },
        {
            "code": "+995",
            "name": "Georgia"
        },
        {
            "code": "+49",
            "name": "Germany"
        },
        {
            "code": "+233",
            "name": "Ghana"
        },
        {
            "code": "+350",
            "name": "Gibraltar"
        },
        {
            "code": "+30",
            "name": "Greece"
        },
        {
            "code": "+299",
            "name": "Greenland"
        },
        {
            "code": "+1 473",
            "name": "Grenada"
        },
        {
            "code": "+590",
            "name": "Guadeloupe"
        },
        {
            "code": "+1 671",
            "name": "Guam"
        },
        {
            "code": "+502",
            "name": "Guatemala"
        },
        {
            "code": "+224",
            "name": "Guinea"
        },
        {
            "code": "+245",
            "name": "Guinea-Bissau"
        },
        {
            "code": "+595",
            "name": "Guyana"
        },
        {
            "code": "+509",
            "name": "Haiti"
        },
        {
            "code": "+504",
            "name": "Honduras"
        },
        {
            "code": "+852",
            "name": "Hong Kong SAR China"
        },
        {
            "code": "+36",
            "name": "Hungary"
        },
        {
            "code": "+354",
            "name": "Iceland"
        },
        {
            "code": "+91",
            "name": "India"
        },
        {
            "code": "+62",
            "name": "Indonesia"
        },
        {
            "code": "+98",
            "name": "Iran"
        },
        {
            "code": "+964",
            "name": "Iraq"
        },
        {
            "code": "+353",
            "name": "Ireland"
        },
        {
            "code": "+972",
            "name": "Israel"
        },
        {
            "code": "+39",
            "name": "Italy"
        },
        {
            "code": "+225",
            "name": "Ivory Coast"
        },
        {
            "code": "+1 876",
            "name": "Jamaica"
        },
        {
            "code": "+81",
            "name": "Japan"
        },
        {
            "code": "+962",
            "name": "Jordan"
        },
        {
            "code": "+7 7",
            "name": "Kazakhstan"
        },
        {
            "code": "+254",
            "name": "Kenya"
        },
        {
            "code": "+686",
            "name": "Kiribati"
        },
        {
            "code": "+965",
            "name": "Kuwait"
        },
        {
            "code": "+996",
            "name": "Kyrgyzstan"
        },
        {
            "code": "+856",
            "name": "Laos"
        },
        {
            "code": "+371",
            "name": "Latvia"
        },
        {
            "code": "+961",
            "name": "Lebanon"
        },
        {
            "code": "+266",
            "name": "Lesotho"
        },
        {
            "code": "+231",
            "name": "Liberia"
        },
        {
            "code": "+218",
            "name": "Libya"
        },
        {
            "code": "+423",
            "name": "Liechtenstein"
        },
        {
            "code": "+370",
            "name": "Lithuania"
        },
        {
            "code": "+352",
            "name": "Luxembourg"
        },
        {
            "code": "+853",
            "name": "Macau SAR China"
        },
        {
            "code": "+389",
            "name": "Macedonia"
        },
        {
            "code": "+261",
            "name": "Madagascar"
        },
        {
            "code": "+265",
            "name": "Malawi"
        },
        {
            "code": "+60",
            "name": "Malaysia"
        },
        {
            "code": "+960",
            "name": "Maldives"
        },
        {
            "code": "+223",
            "name": "Mali"
        },
        {
            "code": "+356",
            "name": "Malta"
        },
        {
            "code": "+692",
            "name": "Marshall Islands"
        },
        {
            "code": "+596",
            "name": "Martinique"
        },
        {
            "code": "+222",
            "name": "Mauritania"
        },
        {
            "code": "+230",
            "name": "Mauritius"
        },
        {
            "code": "+262",
            "name": "Mayotte"
        },
        {
            "code": "+52",
            "name": "Mexico"
        },
        {
            "code": "+691",
            "name": "Micronesia"
        },
        {
            "code": "+1 808",
            "name": "Midway Island"
        },
        {
            "code": "+373",
            "name": "Moldova"
        },
        {
            "code": "+377",
            "name": "Monaco"
        },
        {
            "code": "+976",
            "name": "Mongolia"
        },
        {
            "code": "+382",
            "name": "Montenegro"
        },
        {
            "code": "+1664",
            "name": "Montserrat"
        },
        {
            "code": "+212",
            "name": "Morocco"
        },
        {
            "code": "+95",
            "name": "Myanmar"
        },
        {
            "code": "+264",
            "name": "Namibia"
        },
        {
            "code": "+674",
            "name": "Nauru"
        },
        {
            "code": "+977",
            "name": "Nepal"
        },
        {
            "code": "+31",
            "name": "Netherlands"
        },
        {
            "code": "+599",
            "name": "Netherlands Antilles"
        },
        {
            "code": "+1 869",
            "name": "Nevis"
        },
        {
            "code": "+687",
            "name": "New Caledonia"
        },
        {
            "code": "+64",
            "name": "New Zealand"
        },
        {
            "code": "+505",
            "name": "Nicaragua"
        },
        {
            "code": "+227",
            "name": "Niger"
        },
        {
            "code": "+234",
            "name": "Nigeria"
        },
        {
            "code": "+683",
            "name": "Niue"
        },
        {
            "code": "+672",
            "name": "Norfolk Island"
        },
        {
            "code": "+850",
            "name": "North Korea"
        },
        {
            "code": "+1 670",
            "name": "Northern Mariana Islands"
        },
        {
            "code": "+47",
            "name": "Norway"
        },
        {
            "code": "+968",
            "name": "Oman"
        },
        {
            "code": "+92",
            "name": "Pakistan"
        },
        {
            "code": "+680",
            "name": "Palau"
        },
        {
            "code": "+970",
            "name": "Palestinian Territory"
        },
        {
            "code": "+507",
            "name": "Panama"
        },
        {
            "code": "+675",
            "name": "Papua New Guinea"
        },
        {
            "code": "+595",
            "name": "Paraguay"
        },
        {
            "code": "+51",
            "name": "Peru"
        },
        {
            "code": "+63",
            "name": "Philippines"
        },
        {
            "code": "+48",
            "name": "Poland"
        },
        {
            "code": "+351",
            "name": "Portugal"
        },
        {
            "code": "+1 787",
            "name": "Puerto Rico"
        },
        {
            "code": "+974",
            "name": "Qatar"
        },
        {
            "code": "+262",
            "name": "Reunion"
        },
        {
            "code": "+40",
            "name": "Romania"
        },
        {
            "code": "+7",
            "name": "Russia"
        },
        {
            "code": "+250",
            "name": "Rwanda"
        },
        {
            "code": "+685",
            "name": "Samoa"
        },
        {
            "code": "+378",
            "name": "San Marino"
        },
        {
            "code": "+966",
            "name": "Saudi Arabia"
        },
        {
            "code": "+221",
            "name": "Senegal"
        },
        {
            "code": "+381",
            "name": "Serbia"
        },
        {
            "code": "+248",
            "name": "Seychelles"
        },
        {
            "code": "+232",
            "name": "Sierra Leone"
        },
        {
            "code": "+65",
            "name": "Singapore"
        },
        {
            "code": "+421",
            "name": "Slovakia"
        },
        {
            "code": "+386",
            "name": "Slovenia"
        },
        {
            "code": "+677",
            "name": "Solomon Islands"
        },
        {
            "code": "+27",
            "name": "South Africa"
        },
        {
            "code": "+500",
            "name": "South Georgia and the South Sandwich Islands"
        },
        {
            "code": "+82",
            "name": "South Korea"
        },
        {
            "code": "+34",
            "name": "Spain"
        },
        {
            "code": "+94",
            "name": "Sri Lanka"
        },
        {
            "code": "+249",
            "name": "Sudan"
        },
        {
            "code": "+597",
            "name": "Suriname"
        },
        {
            "code": "+268",
            "name": "Swaziland"
        },
        {
            "code": "+46",
            "name": "Sweden"
        },
        {
            "code": "+41",
            "name": "Switzerland"
        },
        {
            "code": "+963",
            "name": "Syria"
        },
        {
            "code": "+886",
            "name": "Taiwan"
        },
        {
            "code": "+992",
            "name": "Tajikistan"
        },
        {
            "code": "+255",
            "name": "Tanzania"
        },
        {
            "code": "+66",
            "name": "Thailand"
        },
        {
            "code": "+670",
            "name": "Timor Leste"
        },
        {
            "code": "+228",
            "name": "Togo"
        },
        {
            "code": "+690",
            "name": "Tokelau"
        },
        {
            "code": "+676",
            "name": "Tonga"
        },
        {
            "code": "+1 868",
            "name": "Trinidad and Tobago"
        },
        {
            "code": "+216",
            "name": "Tunisia"
        },
        {
            "code": "+90",
            "name": "Turkey"
        },
        {
            "code": "+993",
            "name": "Turkmenistan"
        },
        {
            "code": "+1 649",
            "name": "Turks and Caicos Islands"
        },
        {
            "code": "+688",
            "name": "Tuvalu"
        },
        {
            "code": "+1 340",
            "name": "U.S. Virgin Islands"
        },
        {
            "code": "+256",
            "name": "Uganda"
        },
        {
            "code": "+380",
            "name": "Ukraine"
        },
        {
            "code": "+971",
            "name": "United Arab Emirates"
        },
        {
            "code": "+44",
            "name": "United Kingdom"
        },
        {
            "code": "+1",
            "name": "United States"
        },
        {
            "code": "+598",
            "name": "Uruguay"
        },
        {
            "code": "+998",
            "name": "Uzbekistan"
        },
        {
            "code": "+678",
            "name": "Vanuatu"
        },
        {
            "code": "+58",
            "name": "Venezuela"
        },
        {
            "code": "+84",
            "name": "Vietnam"
        },
        {
            "code": "+1 808",
            "name": "Wake Island"
        },
        {
            "code": "+681",
            "name": "Wallis and Futuna"
        },
        {
            "code": "+967",
            "name": "Yemen"
        },
        {
            "code": "+260",
            "name": "Zambia"
        },
        {
            "code": "+255",
            "name": "Zanzibar"
        },
        {
            "code": "+263",
            "name": "Zimbabwe"
        }
    ]


	$scope.paisesnombres = ["Mexico", "Colombia"];

	$scope.clean = function () {
		$scope.files22 = [];
		$scope.cvsfile = [];
		$scope.files = [];
		$scope.cvupload = [];
	};

	$scope.cambiarisPortadaFlag = function (valor) {
		$scope.isPortada = valor;
	};

	function getUrlVars() {
		var vars = {};
		var parts = {};
		parts = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function (m, key, value) {
			vars[key] = value;
		});
		return vars;
	}

    var linkId = getUrlVars()["linkid"];
    var ad = getUrlVars()["idadmev"];

	$scope.checkSessionOn = function (linkId) {
		//check here if we have a cookie active if not call login:
        
            $http.get("../api/perfillogincheck/" + linkId).then(function (result) {
                if (result.data !== "") {
                    if (result.data.toString() === "YES") {
                        return false;
                    }
                    else if (result.data.toString() === "NO ACTIVADO") {
                        $scope.isactivado = false;
                        window.location = "loginperfil.html?linkid=" + linkId;
                        return false;
                    }
                    else if (result.data.toString() === "LOGIN") {
                        if (ad === undefined) {
                            $scope.isactivado = true;
                            window.location = "loginperfil.html?linkid=" + linkId;
                            return false;
                        }
                    }
                    else if (result.data.toString() === "NOT FOUND") {
                        window.location = "loginperfil.html?linkid=" + linkId;
                        return false;
                    }
                }
            });
        
	}

	$scope.checkSessionOn(linkId);

	$scope.getLinksFiltered = function (linkId) {
		$http.get("../api/getLinksFiltered/" + linkId).then(function (result) {
			if (result.data.length !== "") {
				$scope.Links = result.data;
				$scope.nuevoLink = $scope.Links[0];
				$scope.editLink($scope.nuevoLink);
				//$scope.getOS($scope.Links);

				//$("#insertLink").html('<div>' + result.data[0].contenido + '</div>');

				/*var div = document.getElementById('codigoQR');
				while (div.firstChild) {
					div.removeChild(div.firstChild);
				}*/

				/*var miCodigoQR = new QRCode("codigoQR");
				miCodigoQR.makeCode(result.data[0].dynamiclink);

				if (result.data[0].ubicacionPerfil === "merida" || result.data[0].ubicacionPerfil === "Merida" || result.data[0].ubicacionPerfil === "Mérida") {
					$scope.isMerida = true;
				}

				$scope.carouselimgs();

				$scope.updateViews();*/
			}
		});
	};

	$scope.getLinks = function () {

		$scope.myFile = [];
		$scope.myCv = [];
		//document.getElementById("myFileField").value = "";
		//document.getElementById("myFileFieldcv").value = "";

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

	$scope.getLinksFiltered(linkId);

    $scope.getLocations();

    $scope.saveLinkResaltado = function (link, linkResaltado) {

        var data = new FormData();

       /* if ($scope.curriculumFile !== undefined) {
            if ($scope.curriculumFile.length !== 0) {
                data.append('cv', $scope.curriculumFile.name);
                data.append($scope.curriculumFile.name, $scope.curriculumFile);
            }
        }*/

       
        data.append('LINKID', link.ID);
        data.append('linkResaltado', JSON.stringify(linkResaltado))

        $http.post("/api/saveLinkResaltado/" , data, {
            headers: { 'Content-Type': undefined },
            transformRequest: angular.identity
        }).success(function (data, status, headers, config) {
            alert(data.data, data.success);
            //$scope.getLinks();
            $scope.getLinksFiltered(linkId);
            $scope.isEditLink = false;
            $scope.isNewLink = false;
            $scope.GetLinksResaltados();
            //$scope.addCarousel();
            //$scope.isagregarimagen = false;
        }).error(function (data, status, headers, config) {
            alert(data.data, data.success);
        });

        $scope.CloseModalRed('Resaltado');
        $scope.linkResaltadoEdit = {};
       // $scope.myCv = [];
        

    };

    $scope.deleteLinkResaltado = function (link, linkResaltado) {

        var data = new FormData();
        data.append('LINKID', link.ID);
        data.append('linkResaltado', JSON.stringify(linkResaltado))

        $http.post("/api/deleteLinkResaltado/", data, {
            headers: { 'Content-Type': undefined },
            transformRequest: angular.identity
        }).success(function (data, status, headers, config) {
            alert(data.data, data.success);
            $scope.GetServices();
            $scope.GetLinksResaltados();
        }).error(function (data, status, headers, config) {
            alert(data.data, data.success);
        });

        $scope.GetLinksResaltados();
    };

	$scope.saveLinkCV = function (link) {

		var data = new FormData();

		/*for (var i in $scope.myCv) {
			data.append($scope.myCv[i].name, $scope.myCv[i]._file);
		}*/

		if ($scope.curriculumFile !== undefined) {
			if ($scope.curriculumFile.length !== 0) {
				data.append('cv', $scope.curriculumFile.name);
				data.append($scope.curriculumFile.name, $scope.curriculumFile);
			}
        }
		//link.url1 = $scope.url1;
		//link.url2 = $scope.url2;

		//data.append("delete", angular.toJson($scope.filesCarouselToDelete));
		data.append('linkurl', JSON.stringify(link));

		$http.post("/api/saveLinkCV/" + link.ID, data, {
			headers: { 'Content-Type': undefined },
			transformRequest: angular.identity
		}).success(function (data, status, headers, config) {
			alert(data.data, data.success);
			//$scope.getLinks();
			$scope.getLinksFiltered(linkId);
			$scope.isEditLink = false;
			$scope.isNewLink = false;
			//$scope.addCarousel();
			//$scope.isagregarimagen = false;
		}).error(function (data, status, headers, config) {
			alert(data.data, data.success);
		});

		$scope.myCv = [];
		//$scope.filesCarouselToDelete = [];
		//$scope.getLinksFiltered($scope.Links[0]);


	};


    $scope.saveLinkARCHIVO = function (link) {

        var data = new FormData();

        /*for (var i in $scope.myCv) {
            data.append($scope.myCv[i].name, $scope.myCv[i]._file);
        }*/

        if ($scope.archivoFile !== undefined) {
            if ($scope.archivoFile.length !== 0) {
                data.append('archivo', $scope.archivoFile.name);
                data.append($scope.archivoFile.name, $scope.archivoFile);
            }
        }

        //link.url1 = $scope.url1;
        //link.url2 = $scope.url2;

        //data.append("delete", angular.toJson($scope.filesCarouselToDelete));
        data.append('linkurl', JSON.stringify(link));

        $http.post("/api/saveLinkARCHIVO/" + link.ID, data, {
            headers: { 'Content-Type': undefined },
            transformRequest: angular.identity
        }).success(function (data, status, headers, config) {
            alert(data.data, data.success);
            //$scope.getLinks();
            $scope.getLinksFiltered(linkId);
            $scope.isEditLink = false;
            $scope.isNewLink = false;
            //$scope.addCarousel();
            //$scope.isagregarimagen = false;
        }).error(function (data, status, headers, config) {
            alert(data.data, data.success);
        });

        $scope.myArchivo = [];
        //$scope.filesCarouselToDelete = [];
        //$scope.getLinksFiltered($scope.Links[0]);


    };



	$scope.saveLinkCarousel = function (link ) {

		var data = new FormData();

		for (var i in $scope.files) {
			data.append($scope.files[i].name, $scope.files[i]._file);
		}

		//link.url1 = $scope.url1;
		//link.url2 = $scope.url2;

		data.append("delete", angular.toJson($scope.filesCarouselToDelete));
		data.append('linkurl', JSON.stringify(link));

		$http.post("/api/saveLinkCarousel/" + link.ID, data, {
			headers: { 'Content-Type': undefined },
			transformRequest: angular.identity
		}).success(function (data, status, headers, config) {
			alert(data.data, data.success);
			//$scope.getLinks();
			$scope.getLinksFiltered(linkId);
			$scope.isEditLink = false;
			$scope.isNewLink = false;
			$scope.addCarousel();
			//$scope.isagregarimagen = false;
		}).error(function (data, status, headers, config) {
			alert(data.data, data.success);
		});

		$scope.files = [];
		$scope.filesCarouselToDelete = [];
		//$scope.getLinksFiltered($scope.Links[0]);
		
		
	};

	$scope.addCarousel = function () {
		
		
		//$scope.isEditLink = true;
		$scope.isagregarimagen = true;
		//$scope.isNewLink = false;
		//link.enable = true;
		//$scope.nuevoLink = link;
		$scope.clean();
		$scope.filesCarouselToDelete = [];
		$scope.files = [];
		document.getElementById("myFileCarousel").value = "";
		
		$http.get("api/getCarouselImagenes/" + linkId).then(function (result) {
			if (result.data !== "") {
				$scope.filesCarousel = result.data;

				var result1 = Object.values($scope.filesCarousel).filter(function (item) {
					if (item !== null) {
						return item.IMAGEN === null;
					}
				});
			}
		});
    };

    $scope.GetServices = function () {
        $scope.clean();
        $http.get("api/getServices/" + linkId).then(function (result) {
            if (result.data !== "") {
                $scope.services = result.data;
            }
        });
    };

    $scope.GetLinksResaltados = function () {
        $scope.clean();
        $http.get("api/getLinksResaltados/" + linkId).then(function (result) {
            if (result.data !== "") {
                $scope.LinksResaltados = result.data;
            }
        });
    };

    $scope.editService = function (service) {
        $scope.isNewService = false;
        $scope.serviceModel = service;
    };

    $scope.agregarNuevo = function () {
        $scope.serviceModel = {};
        $scope.service = {}
        $scope.service.IDLINK = linkId;
        $scope.service.SERVICIO = "";
        $scope.service.DESCRIPCION = "";
        $scope.isNewService = true;
    };

    $scope.saveServicios = function (service) {

		var titulo = document.getElementById("tituloservicio").value;
		
		if(titulo.length > 0)
		{
			var data = new FormData();
			service.IDLINK = linkId;
			data.append('service', JSON.stringify(service));
			
			$http.post("/api/saveService/", data, {
				headers: { 'Content-Type': undefined },
				transformRequest: angular.identity
			}).success(function (data, status, headers, config) {
				alert(data.data, data.success);
				$scope.GetServices();
				$scope.serviceModel = {};
				$scope.isNewService = false;
			}).error(function (data, status, headers, config) {
				alert(data.data, data.success);
			});
		}
		else{
			alert("Por favor ingresa un titulo", "warning");
		}
    };


    $scope.deleteService = function (service) {

        var data = new FormData();
        data.append('service', JSON.stringify(service));

        $http.post("/api/deleteService/", data, {
            headers: { 'Content-Type': undefined },
            transformRequest: angular.identity
        }).success(function (data, status, headers, config) {
            alert(data.data, data.success);
            $scope.GetServices();
        }).error(function (data, status, headers, config) {
            alert(data.data, data.success);
        });

        $scope.GetServices();
        $scope.serviceModel = "";
    };

    $scope.GetServices();

    $scope.GetLinksResaltados();

	$scope.eliminarimagenedit = function (file, link) {

		$scope.filesCarouselToDelete.push(file);

		var index = $scope.filesCarousel.indexOf(file);
		if (index > -1) {
			$scope.filesCarousel.splice(index, 1);
		}

		$scope.saveLinkCarousel(link);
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


	$scope.deletecv = function (link) {
		$scope.delcv = true;
		link.cv = '';
		$scope.myCv = [];
		alert("CV eliminado");

	
		document.getElementById("myFileFieldcv").value = "";
		
	};

	$scope.deleteimage = function (link) {
		$scope.delimg = true;
		link.image = null;
		$scope.myFile = [];
		//document.getElementById("myFileField").value = "";
        document.getElementById("avatar").src = "../temp/link/mevica.jpg"	
        $scope.deleteImageLink(link);
	};
	
	$scope.deleteimageportada = function (link) {
		$scope.delimg = true;
		link.imagenportada = '';
		$scope.myFile = [];
		alert("Imagen eliminada");
		document.getElementById("myFileFieldPortada").value = "";
		document.getElementById("avatarportada").src = "../temp/link/mevica.jpg"		
	};

	$scope.cancelEditCarousel = function () {
		//link.enable = false;
		$scope.isEditLink = false;
		$scope.isNewLink = false;
		//$scope.getLinks();
		$scope.getLinksFiltered(linkId);
		$scope.clean();
		//$scope.isagregarimagen = false;
	};	
	
	$scope.saveLink = function (link, notify) {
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


			if ($scope.myCv !== undefined) {
				if ($scope.myCv.length !== 0) {
					data.append('cv', $scope.myCv.name);
					data.append($scope.myCv.name, $scope.myCv);

					if ($scope.myCv.name !== undefined) {
						$scope.delcv = false;
					}
				}
			}

			link.horasubicacion1 = $('#cbox1').prop('checked') ? "true" : "false";
			link.horasubicacion2 = $('#cbox2').prop('checked') ? "true" : "false";
			link.horasubicacion3 = $('#cbox3').prop('checked') ? "true" : "false";

			/*if ($scope.delcv && $scope.myCv.name === undefined) {
				link.cv = "";
			}*/


			/*if ($scope.delimg && $scope.myFile.name === undefined) {
				link.imagen = "";
			}*/
		

			data.append('link', JSON.stringify(link));
			data.append('isEditLink', "True");

			$http.post("/api/saveLink/", data, {
				headers: { 'Content-Type': undefined },
				transformRequest: angular.identity
			}).success(function (data, status, headers, config) {
				if (notify) {
					alert(data.data, data.success);
				}
				//$scope.getLinks();
				$scope.getLinksFiltered(linkId);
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

    $scope.deleteImageLink = function (link) {
        var data = new FormData();
        data.append('link', JSON.stringify(link));
        data.append('isEditLink', "True");

        $http.post("/api/deleteImageLink/", data, {
            headers: { 'Content-Type': undefined },
            transformRequest: angular.identity
        }).success(function (data, status, headers, config) {
            if (notify) {
                alert(data.data, data.success);
            }
            //$scope.getLinks();
            $scope.getLinksFiltered(linkId);
            $scope.isEditLink = false;
            $scope.isNewLink = false;
        }).error(function (data, status, headers, config) {
            alert(data.data, data.success);
        });
    };

	$scope.deleteLink = function (link) {
		var data = new FormData();
		data.append('link', JSON.stringify(link));

		$http.post("/api/deleteLink/", data, {
			headers: { 'Content-Type': undefined },
			transformRequest: angular.identity
		}).success(function (data, status, headers, config) {
			alert(data.data, data.success);
			//$scope.getLinks();
			$scope.getLinksFiltered(linkId);
			$scope.isEditLink = false;
			$scope.isNewLink = false;
		}).error(function (data, status, headers, config) {
			alert(data.data, data.success);
			$scope.isEditLink = false;
			$scope.isNewLink = false;
		});
	};

    $scope.cancelEditLink = function (linkId) {
		
		$http.get("../api/closeeditlink/" + linkId).then(function (result) {
			if (result.data.toString() === "OK") {
				window.location = "smartcard.html";
			} else {
				alert("Intente de nuevo cerrar su sesion, gracias")
			}
		});
	};

	$scope.verperfil = function (linkId) {

		window.location = "miperfil.html?linkid=" + linkId;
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
		//$scope.myCv = [];
		//document.getElementById("myFileField").value = "";

		/*if (document.getElementById("myFileFieldcv") !== null) {
			document.getElementById("myFileFieldcv").value = "";
		}*/
		$scope.files22 = [];
		$scope.cvsfile = [];
		//$scope.isEditLink = true;
		//$scope.isNewLink = false;
		//link.enable = true;
		
		if(link.imagen == "")
		{
			link.imagen = "mevica.jpg";
		}
		
		//$scope.nuevoLink = link;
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

	$scope.OpenModalAddEditRedesSociales = function (red) {
        $scope.red = red;
        $scope.linkResaltadoEdit = {};
		$("#myModalEditRedesSociales").modal(); 
		document.getElementById("redesid").removeAttribute("hidden");
		document.getElementById("labelitemsid").removeAttribute("hidden");

		
	};

    $scope.OpenModalEditRedesSociales = function (red, linkResaltado) {
        $scope.red = red;
        $scope.linkResaltadoEdit = {};
        $scope.linkResaltadoEdit = linkResaltado;
        
        $("#myModalEditRedesSociales").modal();
        document.getElementById("redesid").removeAttribute("hidden");
		//document.getElementById("redesid").removeAttribute("hidden");
		//document.getElementById("labelitemsid").removeAttribute("hidden");

		if (red !== "") {
			document.getElementById("redesid").setAttribute("hidden", true);
			document.getElementById("labelitemsid").setAttribute("hidden", true);
		}
	};

	$scope.CloseModalRed = function (reds) {
		$("#myModalEditRedesSociales").modal('hide');
		document.getElementById("redesid").setAttribute("hidden", false);
		document.getElementById("labelitemsid").setAttribute("hidden", false);

		if (reds === "Curriculum") {
			location.reload();
        }

        if (reds === "Archivo") {
            location.reload();
        }

        if (reds === "Resaltado") {
            location.reload();
        }
	};

	$scope.CloseModalPortada = function () {
		$("#modal").modal('hide');
		setTimeout(function () { location.reload(); }, 100);
	};

    $scope.openImgPicker = function () {
        $("#ModalImgPicker").modal();
    };

	$scope.addUbicacion = function (link) {

		if (link.ubicacion1title === null || link.ubicacion1title.length === 0) {
			$scope.CloseModalUbicacion2();
			$scope.CloseModalUbicacion3();
			$scope.OpenModalUbicacion1();
		} else if (link.ubicacion2title === null || link.ubicacion2title.length === 0) {
			$scope.CloseModalUbicacion1();
			$scope.CloseModalUbicacion3();
			$scope.OpenModalUbicacion2();
		} else if (link.ubicacion3title === null || link.ubicacion3title.length === 0) {
			$scope.CloseModalUbicacion2();
			$scope.CloseModalUbicacion1();
			$scope.OpenModalUbicacion3();
		}
		else {
			alert('No se permite agregar mas de 3 ubicaciones. Gracias')
		}
	}

	$scope.CloseModalUbicacion1 = function () {
		$("#myModalUbicacion1").modal('hide');
	};

	$scope.OpenModalUbicacion1 = function () {
		$("#myModalUbicacion1").modal();
	};

	$scope.CloseModalUbicacion2 = function () {
		$("#myModalUbicacion2").modal('hide');
	};

	$scope.OpenModalUbicacion2 = function () {
		$("#myModalUbicacion2").modal();
	};

	$scope.CloseModalUbicacion3 = function () {
		$("#myModalUbicacion3").modal('hide');
	};

	$scope.OpenModalUbicacion3 = function () {
		$("#myModalUbicacion3").modal();
	};

	$scope.CloseModalUbicacion = function (ubicacionid) {

		if (ubicacionid === 1) {
			$scope.numeroubicaciones = 1;
			$("#myModalUbicacion1").modal('hide');
		} else if (ubicacionid === 2) {
			$scope.numeroubicaciones = 2;
			$("#myModalUbicacion2").modal('hide');
		} else if (ubicacionid === 3) {
			$scope.numeroubicaciones = 3;
			$("#myModalUbicacion3").modal('hide');
		}

	}

	$scope.CleanUbicacion1= function(link)
	{
		link.ubicacion1title = "";
		link.ubicacion1direccion = "";
		link.ubicacion1 = "";
		link.telubicacion1 = "";
		link.tel2ubicacion1 = "";
		link.whatsubicacion1 = "";
		link.horasubicacion1 = "";
		link.horarios = "";
	}

	$scope.CleanUbicacion2 = function(link)
	{
		link.ubicacion2title = "";
		link.ubicacion2direccion = "";
		link.ubicacion2 = "";
		link.telubicacion2 = "";
		link.tel2ubicacion2 = "";
		link.whatsubicacion2 = "";
		link.horasubicacion2 = "";
		link.horarios2 = "";
	}

	$scope.CleanUbicacion3 = function(link)
	{
		link.ubicacion3title = "";
		link.ubicacion3direccion = "";
		link.ubicacion3 = "";
		link.telubicacion3 = "";
		link.tel2ubicacion3 = "";
		link.whatsubicacion3 = "";
		link.horasubicacion3 = "";
		link.horarios3 = "";
	}

	$scope.checkboxModel = {

		value: 'YES'
	};

	$scope.addCarousel();

	$scope.presaveCarousel = function () {
		$scope.saveLinkCarousel($scope.nuevoLink);
	}


	$scope.presaveCV = function (cvfile) {
		$scope.curriculumFile = cvfile;
		$scope.saveLinkCV($scope.nuevoLink, false);
    }

    $scope.presaveARCHIVO = function (archivofile) {
        $scope.archivoFile = archivofile;
        $scope.saveLinkARCHIVO($scope.nuevoLink, false);
    }

    $scope.setRedesValue = function (red) {
        if (red !== "") {
            $scope.red = red;
			document.getElementById("redesid").setAttribute("hidden", true);
			document.getElementById("labelitemsid").setAttribute("hidden", true); 
        }
	}

	$scope.addCountries = function () {


    }

    $scope.DownloadQR = function () {
       // var img = document.getElementById('codigoQR');
        var img = document.querySelector('#codigoQR img');
            var url = img.src;
            var a = document.createElement('a');
            a.href = url;
            a.download = 'CodigoQR.jpg';
            a.click();
            e.preventDefault();
    }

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


MevicaApp.directive('cvModel', ['$parse', function ($parse) {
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

					scope.presaveCV(element[0].files[0]);
				});
			});
		}/*,
		resolve: {
			controllerscope: function () {
				return $scope;
			}
		}*/
	};
}]);

MevicaApp.directive('archivoModel', ['$parse', function ($parse) {
    return {
        restrict: 'A', //the directive can be used as an attribute only

        /*
         link is a function that defines functionality of directive
         scope: scope associated with the element
         element: element on which this directive used
         attrs: key value pair of element attributes
         */
        link: function (scope, element, attrs) {
            var model = $parse(attrs.archivoModel),
                modelSetter = model.assign; //define a setter for demoFileModel

            //Bind change event on the element
            element.bind('change', function () {
                //Call apply on scope, it checks for value changes and reflect them on UI
                scope.$apply(function () {
                    //set the model value

                    modelSetter(scope, element[0].files[0]);

                    scope.presaveARCHIVO(element[0].files[0]);
                });
            });
        }/*,
		resolve: {
			controllerscope: function () {
				return $scope;
			}
		}*/
    };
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

					scope.presaveCarousel();
					values = [];
					
				});
            });
        }
    };
}]);

