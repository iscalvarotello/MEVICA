window.addEventListener('DOMContentLoaded', function () {
	var avatar = document.getElementById('avatar');
	var avatarportada = document.getElementById('avatarportada');
	var image = document.getElementById('image');
	var input = document.getElementById('myFileField');
	var inputportada = document.getElementById('myFileFieldPortada');
	var LinkID = document.getElementById('linkIDImage').innerHTML;
	var $progress = $('.progress');
	var $progressBar = $('.progress-bar');
	var $alert = $('.alert');
	var $modal = $('#modal');
	var cropper;
	var cropBoxData;
	var canvasData;
	var isPortadaValidate;	
	var minCroppedWidth = 0;
	var minCroppedHeight = 0;
	var maxCroppedWidth = 0;
	var maxCroppedHeight = 0; 
	


	$('[data-toggle="tooltip"]').tooltip();
	
	  // Options
  actions.querySelector('.docs-toggles').onchange = function (event) {
    var e = event || window.event;
    var target = e.target || e.srcElement;
    var cropBoxData;
    var canvasData;
    var isCheckbox;
    var isRadio;

    if (!cropper) {
      return;
    }

    if (target.tagName.toLowerCase() === 'label') {
      target = target.querySelector('input');
    }

    isCheckbox = target.type === 'checkbox';
    isRadio = target.type === 'radio';

    if (isCheckbox || isRadio) {
      if (isCheckbox) {
        options[target.name] = target.checked;
        cropBoxData = cropper.getCropBoxData();
        canvasData = cropper.getCanvasData();

        options.ready = function () {
          console.log('ready');
          cropper.setCropBoxData(cropBoxData).setCanvasData(canvasData);
        };
      } else {
        options[target.name] = target.value;
        options.ready = function () {
          console.log('ready');
        };
      }

      // Restart
      cropper.destroy();
      cropper = new Cropper(image, options);
    }
  };

  // Methods
  actions.querySelector('.docs-buttons').onclick = function (event) {
    var e = event || window.event;
    var target = e.target || e.srcElement;
    var cropped;
    var result;
    var input;
    var data;

    if (!cropper) {
      return;
    }

    while (target !== this) {
      if (target.getAttribute('data-method')) {
        break;
      }

      target = target.parentNode;
    }

    if (target === this || target.disabled || target.className.indexOf('disabled') > -1) {
      return;
    }

    data = {
      method: target.getAttribute('data-method'),
      target: target.getAttribute('data-target'),
      option: target.getAttribute('data-option') || undefined,
      secondOption: target.getAttribute('data-second-option') || undefined
    };

    cropped = cropper.cropped;

    if (data.method) {
      if (typeof data.target !== 'undefined') {
        input = document.querySelector(data.target);

        if (!target.hasAttribute('data-option') && data.target && input) {
          try {
            data.option = JSON.parse(input.value);
          } catch (e) {
            console.log(e.message);
          }
        }
      }

      switch (data.method) {
        case 'rotate':
          if (cropped && options.viewMode > 0) {
            cropper.clear();
          }

          break;

        case 'getCroppedCanvas':
          try {
            data.option = JSON.parse(data.option);
          } catch (e) {
            console.log(e.message);
          }

          if (uploadedImageType === 'image/jpeg') {
            if (!data.option) {
              data.option = {};
            }

            data.option.fillColor = '#fff';
          }

          break;
      }

      result = cropper[data.method](data.option, data.secondOption);

      switch (data.method) {
        case 'rotate':
          if (cropped && options.viewMode > 0) {
            cropper.crop();
          }

          break;

        case 'scaleX':
        case 'scaleY':
          target.setAttribute('data-option', -data.option);
          break;

        case 'getCroppedCanvas':
          if (result) {
            // Bootstrap's Modal
            $('#getCroppedCanvasModal').modal().find('.modal-body').html(result);

            if (!download.disabled) {
              download.download = uploadedImageName;
              download.href = result.toDataURL(uploadedImageType);
            }
          }

          break;

        case 'destroy':
          cropper = null;

          if (uploadedImageURL) {
            URL.revokeObjectURL(uploadedImageURL);
            uploadedImageURL = '';
            image.src = originalImageURL;
          }

          break;
      }

      if (typeof result === 'object' && result !== cropper && input) {
        try {
          input.value = JSON.stringify(result);
        } catch (e) {
          console.log(e.message);
        }
      }
    }
  };

  document.body.onkeydown = function (event) {
    var e = event || window.event;

    if (e.target !== this || !cropper || this.scrollTop > 300) {
      return;
    }

    switch (e.keyCode) {
      case 37:
        e.preventDefault();
        cropper.move(-1, 0);
        break;

      case 38:
        e.preventDefault();
        cropper.move(0, -1);
        break;

      case 39:
        e.preventDefault();
        cropper.move(1, 0);
        break;

      case 40:
        e.preventDefault();
        cropper.move(0, 1);
        break;
    }
  };

	input.addEventListener('change', function (e) {
		var files = e.target.files;
		var done = function (url) {
			input.value = '';
			image.src = url;
			$alert.hide();
			
							
				$("#modal").on('hidden.bs.modal', function () {
				$(this).data('bs.modal', null);
				});
				
				$modal.on('hidden.bs.modal', function () {
				$(this).data('bs.modal', null);
				});
				
				$modal.on('shown.bs.modal', function () {
				cropper = new Cropper(image, {	
				dragMode: 'move',
				viewMode: 3,
				aspectRatio: 1,
				autoCropArea: 0.65,
				restore: false,
				guides: false,
				highlight: false,
				cropBoxMovable: false,
				cropBoxResizable: false,
				toggleDragModeOnDblclick: false,
				ready: function (e) {
				  console.log(e.type);
				},
				cropstart: function (e) {
				  console.log(e.type, e.detail.action);
				},
				cropmove: function (e) {
				  console.log(e.type, e.detail.action);
				},
				cropend: function (e) {
				  console.log(e.type, e.detail.action);
				},
				zoom: function (e) {
				  console.log(e.type, e.detail.ratio);
				},
				data: {			
				  width: (minCroppedWidth + maxCroppedWidth) / 2,
				  height: (minCroppedHeight + maxCroppedHeight) / 2,
				},

				crop: function (event) {
				  var width = event.detail.width;
				  var height = event.detail.height;

				  if (
					width < minCroppedWidth
					|| height < minCroppedHeight
					|| width > maxCroppedWidth
					|| height > maxCroppedHeight
				  ) {
					cropper.setData({
									
					  width: Math.max(minCroppedWidth, Math.min(maxCroppedWidth, width)),
					  height: Math.max(minCroppedHeight, Math.min(maxCroppedHeight, height)),
					});
				  }
				  
				},
			  });
			  }).on('hidden.bs.modal', function () {
				cropBoxData = cropper.getCropBoxData();
				canvasData = cropper.getCanvasData();
				cropper.destroy();
			  });
				
			$modal.modal('show');
		};
		var reader;
		var file;
		var url;

		if (files && files.length > 0) {
			file = files[0];
			
			isPortadaValidate = document.getElementById('isPortada').innerHTML;
			
			if(isPortadaValidate == "false") 
			{
				minCroppedWidth = 300;
				minCroppedHeight = 300;
				maxCroppedWidth = 3200;
				maxCroppedHeight = 3200;
			}
			else
			{
				minCroppedWidth = 1500;
				minCroppedHeight = 500;
				maxCroppedWidth = 5000;
				maxCroppedHeight = 2500;
			}	

			if (URL) {
				done(URL.createObjectURL(file));
			} else if (FileReader) {
				reader = new FileReader();
				reader.onload = function (e) {
					done(reader.result);
				};
				reader.readAsDataURL(file);
			}
		}
	});

	/*inputportada.addEventListener('change', function (e) {
		var files = e.target.files;
		//var croperviewvar = document.querySelector('.cropper-view-box, .cropper-face');
		//croperviewvar.style.borderRadius = 0;
		var done = function (url) {
			inputportada.value = '';
			image.src = url;
			$alert.hide();
			
			
				$("#modal").on('hidden.bs.modal', function () {
				$(this).data('bs.modal', null);
				});
				
				$modal.on('hidden.bs.modal', function () {
				$(this).data('bs.modal', null);
				});
				
				$modal.on('shown.bs.modal', function () {
				cropper = new Cropper(image, {	
				dragMode: 'move',
				viewMode: 1,
				aspectRatio: 3,
				autoCropArea: 0.65,
				restore: false,
				guides: false,
				highlight: false,
				cropBoxMovable: false,
				cropBoxResizable: false,
				toggleDragModeOnDblclick: false,
				ready: function (e) {
				  console.log(e.type);
				},
				cropstart: function (e) {
				  console.log(e.type, e.detail.action);
				},
				cropmove: function (e) {
				  console.log(e.type, e.detail.action);
				},
				cropend: function (e) {
				  console.log(e.type, e.detail.action);
				},
				zoom: function (e) {
				  console.log(e.type, e.detail.ratio);
				},

				data: {			
				  width: (minCroppedWidth + maxCroppedWidth) / 2,
				  height: (minCroppedHeight + maxCroppedHeight) / 2,
				},

				crop: function (event) {
				var width = event.detail.width;
				var height = event.detail.height;
				document.querySelector('.cropper-view-box, .cropper-face').style.borderRadius = 0;

				  if (
					width < minCroppedWidth
					|| height < minCroppedHeight
					|| width > maxCroppedWidth
					|| height > maxCroppedHeight
				  ) {
					cropper.setData({
									
					  width: Math.max(minCroppedWidth, Math.min(maxCroppedWidth, width)),
					  height: Math.max(minCroppedHeight, Math.min(maxCroppedHeight, height)),
					});
				  }
				  
				},
			  });
			  }).on('hidden.bs.modal', function () {
				cropBoxData = cropper.getCropBoxData();
				canvasData = cropper.getCanvasData();
				cropper.destroy();
			  });
				
			$modal.modal('show');
		};
		var reader;
		var file;
		var url;

		if (files && files.length > 0) {
			file = files[0];
			
			isPortadaValidate = document.getElementById('isPortada').innerHTML;
			
			if(isPortadaValidate == "false") 
			{
				minCroppedWidth = 300;
				minCroppedHeight = 300;
				maxCroppedWidth = 3200;
				maxCroppedHeight = 3200;
			}
			else
			{
				minCroppedWidth = 1500;
				minCroppedHeight = 500;
				maxCroppedWidth = 5000;
				maxCroppedHeight = 2500;
			}

			if (URL) {
				done(URL.createObjectURL(file));
			} else if (FileReader) {
				reader = new FileReader();
				reader.onload = function (e) {
					done(reader.result);
				};
				reader.readAsDataURL(file);
			}
		}
	});*/
	  
	 

	document.getElementById('crop').addEventListener('click', function () {
		var initialAvatarURL;
		var canvas;
		var LinkID = document.getElementById('linkIDImage').innerHTML;
		var isPortada = document.getElementById('isPortada').innerHTML;

		$modal.modal('hide');


		if (isPortada == "false") {

			if (cropper) {
				canvas = cropper.getCroppedCanvas({
					width: 600,
					height: 600,
				});
				initialAvatarURL = avatar.src;
				avatar.src = canvas.toDataURL();
				$progress.show();
				$alert.removeClass('alert-success alert-warning');
				canvas.toBlob(function (blob) {

					var formData = new FormData();
					var ImageName = "PerfilImagen" + LinkID + ".jpg";

					formData.append('avatar', blob, ImageName);
					formData.append('linkID', LinkID);

					$.ajax('https://localhost:44325/api/SaveImageLink/', {
						method: 'POST',
						data: formData,
						processData: false,
						contentType: false,
						async: false,

						xhr: function () {
							var xhr = new XMLHttpRequest();

							xhr.upload.onprogress = function (e) {
								var percent = '0';
								var percentage = '0%';

								if (e.lengthComputable) {
									percent = Math.round((e.loaded / e.total) * 100);
									percentage = percent + '%';
									$progressBar.width(percentage).attr('aria-valuenow', percent).text(percentage);
								}
							};

							return xhr;
						},
						success: function () {
							var element = document.getElementById("AlertImage");
							element.hidden = false;
							$alert.show().addClass('alert-success').text('Tú imagen se esta editando, favor de esperar hasta que este mensaje desaparezca...');
							setTimeout(function () {

								element.hidden = true;
							}, 20000);
							setTimeout(function(){ location.reload(); }, 20000);	
						},

						error: function () {
							avatar.src = initialAvatarURL;
							$alert.show().addClass('alert-warning').text('Upload error');
						},

						complete: function () {
							$progress.hide();
						},
					});
				});
			}
		}
		else {
			if (cropper) {
				canvas = cropper.getCroppedCanvas({
					width: 1500,
					height: 500,
				});
				initialAvatarURL = avatarportada.src;
				avatarportada.src = canvas.toDataURL();
				$progress.show();
				$alert.removeClass('alert-success alert-warning');
				canvas.toBlob(function (blob) {

					var formData = new FormData();
					var ImageName = "PortadaAvatar" + LinkID + ".jpg";

					formData.append('portadaavatar', blob, ImageName);
					formData.append('portadaLinkID', LinkID);

					$.ajax('https://localhost:44325/api/SaveImagePortadaLink/', {
						method: 'POST',
						data: formData,
						processData: false,
						contentType: false,
						async: false,

						xhr: function () {
							var xhr = new XMLHttpRequest();

							xhr.upload.onprogress = function (e) {
								var percent = '0';
								var percentage = '0%';

								if (e.lengthComputable) {
									percent = Math.round((e.loaded / e.total) * 100);
									percentage = percent + '%';
									$progressBar.width(percentage).attr('aria-valuenow', percent).text(percentage);
								}
							};

							return xhr;
						},
						success: function () {
							var element = document.getElementById("AlertImage");
							element.hidden = false;
							$alert.show().addClass('alert-success').text('Tú imagen se esta editando, favor de esperar hasta que este mensaje desaparezca...');
							setTimeout(function () {

								element.hidden = true;
							}, 25000);
							setTimeout(function(){ location.reload(); }, 25000);							
						},

						error: function () {
							avatarportada.src = initialAvatarURL;
							$alert.show().addClass('alert-warning').text('Upload error');
						},

						complete: function () {
							$progress.hide();
						},
					});
				});
			}
		}

		

	});
});