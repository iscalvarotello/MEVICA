	var textbuscar = document.getElementById('buscar123');
	textbuscar.onkeyup = function () {
		buscar(this);
	}
	function buscar(inputbuscar) {
		var valorabuscar = (inputbuscar.value).toLowerCase().trim();
		var tabla_tr = document.getElementById('tabla123').getElementsByTagName('tbody');
		for (var i = 0; i < tabla_tr.length; i++) {
			var tr = tabla_tr[i];
			var textotr = (tr.innerText).toLowerCase();
			tr.className = (textotr.indexOf(valorabuscar) >= 0) ? "mostrar" : "ocultar";
		}
	}

