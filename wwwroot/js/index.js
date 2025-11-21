/*globals angular*/
var MevicaApp = angular.module('MevicaApp', ['angular.filter', 'froala']).
	value('froalaConfig', {
		key: "AVB8B-21C2E3B3D2F1D1uB-32C-22D-17A6cjfxqrC3xnkF4A3C3H3C6A7B5A3B3C2==",
		language: 'es',
		placeholderText: 'Agrega el contenido de tu blog aqui',
		imageUploadURL: 'UploadFiles',
		imageUpload: true,
		imageUploadMethod: 'POST',
		videoUpload: false,
		fileUpload: false,
		insertFile:false
	});
	
MevicaApp.config(['$compileProvider', function ($compileProvider) {
        $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|ftp|mailto|sms|tel|javascript):/);
 }]);

