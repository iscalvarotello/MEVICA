MevicaApp.controller('editBlogCtrl', ['$scope', '$http', '$filter', '$window', function ($scope, $http, $filter, $window) {

	$scope.Blogs = [];
	$scope.nuevoBlog = [];
	$scope.isNewBlog = false;
	$scope.isEditBlog = false;


	$scope.titleOptions = {
		placeholderText: 'Add a Title',
		toolbarButtons: [['bold', 'italic', 'underline', 'strikeThrough', 'subscript', 'superscript'], ['fontFamily', 'fontSize', 'textColor', 'backgroundColor'], ['inlineClass', 'inlineStyle', 'clearFormatting']],
		charCounterCount: true,
		// Set the image upload parameter.
		// Set the image upload URL.
		imageUploadURL: 'UploadFiles',
		imageUpload: true,
		// Set request type.
		imageUploadMethod: 'POST',
		imageDefaultAlign: 'left',
		imageDefaultDisplay: 'inline-block',
		// Set max image size to 5MB.
		toolbarInline: true,
		events: {
			'froalaEditor.image.beforeUpload': function (e, editor, images) {
				// Before image is uploaded
				const data = new FormData();
				data.append('image', images[0]);

				axios.post('UploadFiles', data, {
					headers: {
						'accept': 'application/json',
						'Accept-Language': 'en-US,en;q=0.8',
						'Content-Type': 'multipart/form-data; boundary=${data._boundary}',
					}
				}).then(res => {
					editor.image.insert(res.data.data.link, null, null, editor.image.get());
				}).catch(err => {
					console.log(err);
				});

				if (images.length) {
					// Create a File Reader.
					const reader = new FileReader();
					// Set the reader to insert images when they are loaded.
					reader.onload = (ev) => {
						const result = ev.target['result'];
						editor.image.insert(result, null, null, editor.image.get());
						console.log(ev, editor.image, ev.target['result'])
					};
					// Read image as base64.
					reader.readAsDataURL(images[0]);
				}

				return false;
			},
			'contentChanged': function (e, editor) {
				console.log('content changed', $scope.titleOptions.froalaEditor.html.get());
			},
			'initialized': function (editor) {
				console.log('initialized', this);
			}
			
		}
	};

	$scope.initialize = function (initControls) {
		$scope.initControls = initControls;
		$scope.deleteAll = function () {
			initControls.getEditor().html.set('34434');
		};
	};

	$scope.myTitle = '<span style="font-family: Verdana,Geneva,sans-serif; font-size: 30px;">My Document\'s Title</span><span style="font-size: 18px;"></span></span>';
	$scope.sample2Text = '';
	$scope.sample3Text = 'Check out the <a href="https://www.froala.com/wysiwyg-editor">Froala Editor</a>';

	$scope.imgModel = { src: 'image.jpg' };

	$scope.buttonModel = { innerHTML: 'Click Me' };

	$scope.inputModel = { placeholder: 'I am an input!' };
	$scope.inputOptions = {
		angularIgnoreAttrs: ['class', 'ng-model', 'id', 'froala']
	}

	$scope.initializeLink = function (linkInitControls) {
		$scope.linkInitControls = linkInitControls;
	};
	$scope.linkModel = { href: 'https://www.froala.com/wysiwyg-editor' }





	$scope.clean = function () {
		$scope.files = [];
	};


	$scope.getBlogs = function () {
		$http.get("api/getBlogs").then(function (result) {
			if (result.data !== "") {
				$scope.Blogs = result.data;
			}
		});
	};

	$scope.getBlogs();

	$scope.addNewBlog = function () {
		$scope.isEditBlog = false;
		$scope.Blogs.splice(0, 0, {
			'titulo': "",
			'descripcion': "",
			'imagen': "",
			'day': "",
			'month': "",
			'categoria': "",
			'html': "",
			'contenido': "",
			'autor': "",
			'especialidad': "",
			'linkautor': "",
			'linkmevica': "",
			'linkwhatsapp': "https://wa.me/52",
			'linkfacebook': "",
			'linkinstagram': "",
			'linkcorreo': "",
			'linkmessenger': "https://m.me/",
			'enable': true
		});

		$scope.isNewBlog = true;

		$scope.nuevoBlog = $scope.Blogs[0];

	};

	$scope.saveBlog = function (blog) {
		if (blog.titulo !== "") {

			var data = new FormData();

			data.append('blog', JSON.stringify(blog));
			data.append('isEditBlog', $scope.isEditBlog);

			for (var i in $scope.files) {
				data.append($scope.files[i].name, $scope.files[i]._file);

				blog.imagen = $scope.files[i].name;
			}

			$http.post("/api/saveBlog/", data, {
				headers: { 'Content-Type': undefined },
				transformRequest: angular.identity
			}).success(function (data, status, headers, config) {
				alert(data.data, data.success);
				$scope.getBlogs();
				$scope.isEditBlog = false;
				$scope.isNewBlog = false;
			}).error(function (data, status, headers, config) {
				alert(data.data, data.success);
			});
		}
		else {
			alert("Por favor ingresa todos los valores", "warning");
		}
	};

	$scope.deleteBlog = function (blog) {
		var data = new FormData();
		data.append('blog', JSON.stringify(blog));

		$http.post("/api/deleteBlog/", data, {
			headers: { 'Content-Type': undefined },
			transformRequest: angular.identity
		}).success(function (data, status, headers, config) {
			alert(data.data, data.success);
			$scope.getBlogs();
			$scope.isEditBlog = false;
			$scope.isNewBlog = false;
		}).error(function (data, status, headers, config) {
			alert(data.data, data.success);
			$scope.isEditBlog = false;
			$scope.isNewBlog = false;
		});
	};

	$scope.cancelEditBlog = function (blog) {
		blog.enable = false;
		$scope.isEditBlog = false;
		$scope.isNewBlog = false;
		$scope.getBlogs();
		$scope.clean();
	};

	$scope.editBlog = function (blog) {
		$scope.isEditBlog = true;
		$scope.isNewBlog = false;
		blog.enable = true;
		$scope.nuevoBlog = blog;
		$scope.clean();
	};

	$scope.clean();


	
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