$(function () {
	var textfield = $("input[name=user]");
	var passwordfield = $("input[name=password]");
	$('button[type="submit"]').click(function (e) {
		e.preventDefault();
		//little validation just to check username
		if (textfield.val() != "") {

			//call ajax
			$.ajax({
				type: "GET",
				url: '/api/logincheck/' + passwordfield.val() + '/' + textfield.val(),
				data: {  },
				success: function (data) {
					if (data.toString() === "OK") {
						$("#output").addClass("alert alert-success animated fadeInUp").html("Welcome back " + "<span style='text-transform:uppercase'>" + textfield.val() + "</span>");
						$("#output").removeClass(' alert-danger');
						$("input").css({
							"height": "0",
							"padding": "0",
							"margin": "0",
							"opacity": "0"
						});

						window.location = "admin.html";
						return false;
					}else
					{
						$("#output").removeClass(' alert alert-success');
						$("#output").addClass("alert alert-danger animated fadeInUp").html("User or Password Invalid");

					}
					
				}
			});


			//$("body").scrollTo("#output");
			

			//show avatar
			/*$(".avatar").css({
				"background-image": "url('http://api.randomuser.me/0.3.2/portraits/women/35.jpg')"
			});*/
		} 
		//console.log(textfield.val());

	});
});
