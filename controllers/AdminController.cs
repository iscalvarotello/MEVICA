using System;
using System.Linq;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using Newtonsoft.Json;
using Microsoft.Net.Http.Headers;
using System.IO;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using System.Collections.Generic;
using System.Threading.Tasks;

using System.Text;
using static System.Net.Mime.MediaTypeNames;
using System.Text.RegularExpressions;

namespace MevicaWeb.controllers
{
	public class AdminController : Controller
    {
		private readonly IOptions<Options> _options;
		private IHostingEnvironment hostingEnv;

		public AdminController(IOptions<Options> options, IHostingEnvironment env)
		{
			_options = options;
			this.hostingEnv = env;
		}

		public IActionResult Index()
		{
			return View();
		}

		[HttpGet("/admin")]
		public void admin()
		{
			Response.Redirect("login.html");
		}

		[HttpGet("/aviso-de-privacidad")]
		public void aviso_de_privacidad()
		{
			Response.Redirect("aviso-de-privacidad.html");
		}


		[HttpGet("/api/logincheck/{password}/{username}")]
		public string logincheck(string password, string username)
		{
			if (username == "mevicaadmin" && password == "mev123")
			{
				HttpContext.Session.SetString("logged", "true");
				return "OK";
			}
			else
			{
				return "NO OK";
			}
		}

		[HttpGet("/api/check")]
		public string check(string password, string username)
		{
			bool sessionlogged = false;

			if (HttpContext.Session.Keys.Contains("logged"))
			{
				sessionlogged = Boolean.Parse(HttpContext.Session.GetString("logged"));
			}

			if (!sessionlogged)
			{
				return "login.html";
			}
			else
			{
				return "true";
			}
		}

		[HttpGet("/api/getLinks")]
		public string getLinks()
		{
			string output = "";
			try
			{
				using (var db = new DatabaseContext())
				{
					_options.Value.Links = db.linksDbSet.ToList<Link>();
					output = JsonConvert.SerializeObject(_options.Value.Links);
				}
			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
			}

			return output;
		}

		//getLocations
		[HttpGet("/api/getLocations")]
		public string getLocations()
		{
			string output = "";
			try
			{
				using (var db = new DatabaseContext())
				{
					_options.Value.Locations = db.linksDbSet.Select(x => x.ubicacionPerfil).ToList<string>();
					output = JsonConvert.SerializeObject(_options.Value.Locations.Distinct());
				}
			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
			}

			return output;
		}

		//getFilteredData

		[HttpGet("/api/getFilteredData/{column}/{value}")]
		public string getFilteredData(string column, string value)
		{
			string output = "";
			try
			{
				using (var db = new DatabaseContext())
				{
					if (column == "ubicacion")
					{
						if (value == "todos")
						{
							_options.Value.Links = db.linksDbSet.ToList<Link>();
							output = JsonConvert.SerializeObject(_options.Value.Links);
						}
						else
						{
							_options.Value.Links = db.linksDbSet.Where(x => x.ubicacionPerfil == value).ToList<Link>();
							output = JsonConvert.SerializeObject(_options.Value.Links);
						}
					}
				}
			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
			}

			return output;
		}

		[HttpGet("/api/getLinksFiltered/{link?}")]
		public string getLinksFiltered(int link)
		{
			string output = "";
			try
			{
				using (var db = new DatabaseContext())
				{
					_options.Value.Links = db.linksDbSet.Where(x => x.ID == link).ToList<Link>();
					output = JsonConvert.SerializeObject(_options.Value.Links);
				}
			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
			}

			return output;
		}


		[HttpPost("/api/saveLink")]
		public ActionResult saveLink()
		{
			string output = "";
			string success = "success";
			string fileNameImagen = "";
			string cvfileNameImagen = "";

			var files = Request.Form.Files;
			string[] keys = Request.Form.Keys.ToArray<string>();
			var links = Request.Form["link"];
			var imageflag = Request.Form["image"];
			var cvflag = Request.Form["cv"];
			var carouselflag = Request.Form["carousel"];


			Link link = Newtonsoft.Json.JsonConvert.DeserializeObject<Link>(links);
			bool isEdit = Boolean.Parse(Request.Form["isEditLink"]);
			try
			{
				if (Request.Form.Files.Count > 0)
				{
					if (imageflag != "undefined")
					{

						//var file = Request.Form.Files[0];

						//if (keys.Contains("image"))
						//{

						//	if (file.Length > 0)
						//	{
						//		var filename = ContentDispositionHeaderValue.Parse(file.ContentDisposition).FileName.ToString().Trim('"');
						//		filename = Path.Combine(hostingEnv.WebRootPath, "temp", "link", filename);
						//		fileNameImagen = filename;
						//		var sieze = file.Length;

						//		using (FileStream fs = System.IO.File.Create(filename))
						//		{
						//			file.CopyTo(fs);
						//			fs.Flush();
						//		}

						//		link.imagen = ContentDispositionHeaderValue.Parse(file.ContentDisposition).FileName.ToString().Trim('"');
						//	}
						//}
					}

					if (keys.Contains("cv"))
					{
						var cv = Request.Form.Files[0];
						if (!keys.Contains("image"))
						{
							cv = Request.Form.Files[0];
						}
						else
						{
							cv = Request.Form.Files[1];
						}

						if (cv.Length > 0)
						{
							var cvfilename = ContentDispositionHeaderValue.Parse(cv.ContentDisposition).FileName.ToString().Trim('"');
							cvfilename = Path.Combine(hostingEnv.WebRootPath, "temp", "link", "docs", cvfilename);
							cvfileNameImagen = cvfilename;
							var sieze = cv.Length;

							using (FileStream fs = System.IO.File.Create(cvfilename))
							{
								cv.CopyTo(fs);
								fs.Flush();
							}

							string root = _options.Value.url_web;
							link.cv = root + "/docscv/" + ContentDispositionHeaderValue.Parse(cv.ContentDisposition).FileName.ToString().Trim('"');
						}
					}

				}

				//LOGICA TO CREATE .VCF file
				if (link.nombres != null)
				{
					if (link.nombres != "")
					{
						link = CreateVCF(link, fileNameImagen);
					}
				}

				//string linkHtmlName = "";
				if (!isEdit)
				{
					//linkHtmlName = "link" + link.ID + "_" + link.nombres.ToLower().Substring(0, 3).Replace(" ", "") + link.apellidoPaterno.ToLower().Substring(0, 3).Replace(" ", "") + System.DateTime.Now.ToString("MMddyyHHmmss") + ".html";

					/*if (!System.IO.File.Exists(Path.Combine(hostingEnv.WebRootPath, "links", linkHtmlName)))
					{
						System.IO.File.Copy(Path.Combine(hostingEnv.WebRootPath, "links", "linktemp.html"), Path.Combine(hostingEnv.WebRootPath, "links", linkHtmlName));
					}*/

					int newId = 0;
					using (var db = new DatabaseContext())
					{
						List<Link> list = new List<Link>();
						if (db.linksDbSet.Count() > 0)
						{
							newId = db.linksDbSet.Last().ID;
							newId = newId + 1;
						}
						else
						{
							newId = 1;
						}
					}

					link.dynamiclink = _options.Value.url_web + "?linkid=" + newId;

					/*if (link.paginaWeb =="")
					{
						link.paginaWeb = link.dynamiclink;
					}*/
				}
				else
				{
					link.dynamiclink = _options.Value.url_web + "/miperfil.html?linkid=" + link.ID;
					//link.linkMevica = 
				}

				if (link.video1 != null)
				{
					if (link.video1 != "")
					{
						string[] videouris = { };
						if (link.video1.Contains("watch?v="))
						{
							videouris = link.video1.Split("=");
							link.video1 = "https://www.youtube.com/embed/" + videouris[videouris.Length - 1];
						}
						else if (link.video1.Contains("https://youtu.be/"))
						{
							videouris = link.video1.Split("/");
							link.video1 = "https://www.youtube.com/embed/" + videouris[videouris.Length - 1];
						}
					}

					
				}

				if (link.video2 != null )
				{
					if (link.video2 != "")
					{
						string[] videouris2 = { };
						if (link.video2.Contains("watch?v="))
						{
							videouris2 = link.video2.Split("=");
							link.video2 = "https://www.youtube.com/embed/" + videouris2[videouris2.Length - 1];
						}
						else if (link.video2.Contains("https://youtu.be/"))
						{
							videouris2 = link.video2.Split("/");
							link.video2 = "https://www.youtube.com/embed/" + videouris2[videouris2.Length - 1];
						}
					}

					
				}

				using (var db = new DatabaseContext())
				{
					if (!isEdit)
					{
						if (!(db.linksDbSet.Where(x => x.nombres.ToUpper() == link.nombres.ToUpper() && x.dynamiclink == link.dynamiclink.ToUpper()).Count() > 0))
						{

							db.Add(link);
							output = "Guardado exitosamente";
						}
						else
						{
							output = "Usuario ya existe, cambie el nombre por favor";
							success = "danger";
						}
					}
					else
					{
						db.Update(link);
						output = "Guardado exitosamente";
					}

					var count = db.SaveChanges();
				}
			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
				success = "danger";
			}

			return Json(new { data = output, success = success });
		}

        [HttpPost("/api/deleteImageLink")]
        public ActionResult deleteImageLink()
        {
            string output = "";
            string success = "success";
            var links = Request.Form["link"];
            Link link = Newtonsoft.Json.JsonConvert.DeserializeObject<Link>(links);
            bool isEdit = Boolean.Parse(Request.Form["isEditLink"]);
            try
            {
               
                using (var db = new DatabaseContext())
                {
					link.imagen = null;
                    if (isEdit)
                    {
                        db.Update(link);
                        output = "Guardado exitosamente";
                    }

                    var count = db.SaveChanges();
                }
            }
            catch (System.Exception ex)
            {
                output = String.Format("ERROR executing program : {0}", ex.Message);
                success = "danger";
            }

            return Json(new { data = output, success = success });
        }

        //getImages
        [HttpGet("/api/getCarouselImagenes/{linkid}")]
		public string getCarouselImagenes(int linkid)
		{
			string output = "";
			try
			{
				using (var db = new DatabaseContext())
				{
					output = JsonConvert.SerializeObject(db.linkCarouselDbSet.Where(x => x.IDLINK == linkid));
				}
			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
			}

			return output;
		}

		//getServices
		[HttpGet("/api/getServices/{linkid}")]
		public string getServices(int linkid)
		{
			string output = "";
			try
			{
				using (var db = new DatabaseContext())
				{
					output = JsonConvert.SerializeObject(db.servicesDbSet.Where(x => x.IDLINK == linkid));
				}
			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
			}

			return output;
		}


		//GetLinksResaltados
		[HttpGet("/api/GetLinksResaltados/{linkid}")]
		public string GetLinksResaltados(int linkid)
		{
			string output = "";
			try
			{
				using (var db = new DatabaseContext())
				{
					output = JsonConvert.SerializeObject(db.linkResaltadoDbSet.Where(x => x.IDLINK == linkid));
				}
			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
			}

			return output;
		}

		[HttpPost("/api/deleteService")]
		public ActionResult deleteService()
		{
			string output;
			string success = "success";
			Services serviceToDelete = Newtonsoft.Json.JsonConvert.DeserializeObject<Services>(Request.Form["service"]);

			try
			{
				using (var db = new DatabaseContext())
				{
					db.Remove(serviceToDelete);
					var count = db.SaveChanges();

					output = "Eliminado exitosamente";
				}
			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
				success = "danger";
			}

			return Json(new { data = output, success = success });
		}

		[HttpPost("/api/saveService")]
		public ActionResult saveService()
		{
			string output;
			string success = "success";
			Services service = Newtonsoft.Json.JsonConvert.DeserializeObject<Services>(Request.Form["service"]);

			try
			{
				using (var db = new DatabaseContext())
				{
					//check if exists or not 
					if (service.ID == 0)
					{
						Services newService = new Services();
						newService.IDLINK = service.IDLINK;
						newService.SERVICIO = service.SERVICIO;
						newService.DESCRIPCION = service.DESCRIPCION;

						db.Add(newService);
						var count = db.SaveChanges();
						output = "Servicio agregado exitosamente";
					}
					else
					{
						//service.ID = db.servicesDbSet.Where(x => x.ID == service.ID).First();
						db.Update(service);
						var count = db.SaveChanges();
						output = "Servicio actualizado exitosamente";
					}
				}
			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
				success = "danger";
			}

			return Json(new { data = output, success = success });
		}

		[HttpPost("/api/SaveImageLink")]
		public ActionResult SaveImageLink()
		{
			string output = "";
			string success = "success";

			//formData.append('avatar', blob, ImageName);
			//formData.append('linkID', linkID);
			var image = Request.Form["avatar"];
			var linkID = Request.Form["LinkID"];
			int newId = 0;

			var files = Request.Form.Files;
			string[] keys = Request.Form.Keys.ToArray<string>();
			string fileNameImagen = "";
			Link link = new Link();

			if (Request.Form.Files.Count > 0)
			{
				var file = Request.Form.Files[0];

				if (file.Length > 0)
				{
					var filename = ContentDispositionHeaderValue.Parse(file.ContentDisposition).FileName.ToString().Trim('"');
					filename = Path.Combine(hostingEnv.WebRootPath, "temp", "link", filename);
					fileNameImagen = filename;
					var sieze = file.Length;

					using (FileStream fs = System.IO.File.Create(filename))
					{
						file.CopyTo(fs);
						fs.Flush();
					}

					/*find link id*/

					if (linkID[0] == "")
					{
						using (var db = new DatabaseContext())
						{
							List<Link> list = new List<Link>();
							if (db.linksDbSet.Count() > 0)
							{
								newId = db.linksDbSet.Last().ID;
								newId = newId + 1;
							}
							else
							{
								newId = 1;
							}
						}

						link.dynamiclink = _options.Value.url_web + "/miperfil.html?linkid=" + newId;
						link.imagen = ContentDispositionHeaderValue.Parse(file.ContentDisposition).FileName.ToString().Trim('"');

						using (var db = new DatabaseContext())
						{
							db.Add(link);
							db.SaveChanges();
						}
					} 
					else
					{
						newId = Convert.ToInt32(linkID[0].ToString());

						using (var db = new DatabaseContext())
						{
							link = db.linksDbSet.Where(x => x.ID == newId).First();
						}

						link.imagen = ContentDispositionHeaderValue.Parse(file.ContentDisposition).FileName.ToString().Trim('"');

						using (var db = new DatabaseContext())
						{
							db.Update(link);
							db.SaveChanges();
						}
					}
				}
			}
			
			return Json(new { data = output, success = success });
		}

		[HttpPost("/api/SaveImagePortadaLink")]
		public ActionResult SaveImagePortadaLink()
		{
			string output = "";
			string success = "success";

			//formData.append('avatar', blob, ImageName);
			//formData.append('linkID', linkID);
			var image = Request.Form["portadaavatar"];
			var linkID = Request.Form["portadaLinkID"];
			int newId = 0;

			var files = Request.Form.Files;
			string[] keys = Request.Form.Keys.ToArray<string>();
			string fileNameImagen = "";
			Link link = new Link();

			if (Request.Form.Files.Count > 0)
			{
				var file = Request.Form.Files[0];

				if (file.Length > 0)
				{
					var filename = ContentDispositionHeaderValue.Parse(file.ContentDisposition).FileName.ToString().Trim('"');
					filename = Path.Combine(hostingEnv.WebRootPath, "temp", "link", filename);
					fileNameImagen = filename;
					var sieze = file.Length;

					using (FileStream fs = System.IO.File.Create(filename))
					{
						file.CopyTo(fs);
						fs.Flush();
					}

					/*find link id*/

					if (linkID[0] == "")
					{
						using (var db = new DatabaseContext())
						{
							List<Link> list = new List<Link>();
							if (db.linksDbSet.Count() > 0)
							{
								newId = db.linksDbSet.Last().ID;
								newId = newId + 1;
							}
							else
							{
								newId = 1;
							}
						}

						link.dynamiclink = _options.Value.url_web + "/miperfil.html?linkid=" + newId;
						link.imagen = ContentDispositionHeaderValue.Parse(file.ContentDisposition).FileName.ToString().Trim('"');

						using (var db = new DatabaseContext())
						{
							db.Add(link);
							db.SaveChanges();
						}
					}
					else
					{
						newId = Convert.ToInt32(linkID[0].ToString());

						using (var db = new DatabaseContext())
						{
							link = db.linksDbSet.Where(x => x.ID == newId).First();
						}

						link.imagenportada = ContentDispositionHeaderValue.Parse(file.ContentDisposition).FileName.ToString().Trim('"');

						using (var db = new DatabaseContext())
						{
							db.Update(link);
							db.SaveChanges();
						}
					}
				}
			}

			return Json(new { data = output, success = success });
		}


		[HttpPost("/api/saveLinkResaltado/")]
		public ActionResult saveLinkResaltado()
		{
			linkResaltado linkResaltado = new linkResaltado();

			string output = "";
			string success = "success";

			var linkID = Request.Form["LINKID"];
			var linkResaltadoObj = Request.Form["linkResaltado"];
			linkResaltado linkRes = Newtonsoft.Json.JsonConvert.DeserializeObject<linkResaltado> (linkResaltadoObj);
			linkRes.IDLINK = int.Parse(linkID.ToString());

			try
			{

				using (var db = new DatabaseContext())
				{
					if (!db.linkResaltadoDbSet.Contains(linkRes))
					{
						if (!(db.linkResaltadoDbSet.Where(x => x.IDLINK == linkID && x.NOMBRE == linkRes.NOMBRE && x.URL == linkRes.URL).Count() > 0))
						{
							db.Add(linkRes);
							var count = db.SaveChanges();
							output = "Link resaltado guardado exitosamente";
						}
						else
						{
							output = "Link resaltado duplicado";
						}
					}
					else
					{
						db.Update(linkRes);
						var count = db.SaveChanges();
						output = "Link resaltado actualizado exitosamente";

					}
				}
			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
				success = "danger";
			}

			return Json(new { data = output, success = success });
		}

        [HttpPost("/api/deleteLinkResaltado/")]
        public ActionResult deleteLinkResaltado()
        {
            linkResaltado linkResaltado = new linkResaltado();

            string output = "";
            string success = "success";

            var linkID = Request.Form["LINKID"];
            var linkResaltadoObj = Request.Form["linkResaltado"];
            linkResaltado linkRes = Newtonsoft.Json.JsonConvert.DeserializeObject<linkResaltado>(linkResaltadoObj);
            linkRes.IDLINK = int.Parse(linkID.ToString());

            try
            {

                using (var db = new DatabaseContext())
                {
                    if (db.linkResaltadoDbSet.Contains(linkRes))
                    {
                        if (!(db.linkResaltadoDbSet.Where(x => x.IDLINK == linkID && x.NOMBRE == linkRes.NOMBRE && x.URL == linkRes.URL).Count() > 0))
                        {
                            db.Remove(linkRes);
                            var count = db.SaveChanges();
                            output = "Link resaltado eliminado exitosamente";
                        }
                        else
                        {
                            output = "Error al eliminar link, intente mas tarde";
                        }
                    }
                }
            }
            catch (System.Exception ex)
            {
                output = String.Format("ERROR executing program : {0}", ex.Message);
                success = "danger";
            }

            return Json(new { data = output, success = success });
        }


        [HttpPost("/api/saveLinkCarousel/{link?}")]
		public ActionResult saveLinkCarousel(int link)
		{
			LinkCarousel linkCarousel;
			LinkCarousel linkCarouselvideo;
			string output = "";
			string success = "success";
			string fileNameImagen = "";

			var imagesToDelete = Request.Form["delete"];
			List<LinkCarousel> linkCarToDelete = Newtonsoft.Json.JsonConvert.DeserializeObject<List<LinkCarousel>>(imagesToDelete);

			var links = Request.Form["linkurl"];

			var files = Request.Form.Files;

			LinkCarousel linkCarousel1 = Newtonsoft.Json.JsonConvert.DeserializeObject<LinkCarousel>(links);

			try
			{
					//Logica para crear imagenes del carousel
					if (!Directory.Exists(Path.Combine(hostingEnv.WebRootPath, "temp", "link", "perfiles", link.ToString())))
					{
						Directory.CreateDirectory(Path.Combine(hostingEnv.WebRootPath, "temp", "link", "perfiles", link.ToString()));
					}

					foreach (var file in files)
					{
						var filename = ContentDispositionHeaderValue.Parse(file.ContentDisposition).FileName.ToString().Trim('"');
						filename = Path.Combine(hostingEnv.WebRootPath, "temp", "link", "perfiles", link.ToString(), filename);
						fileNameImagen = filename;
						var sieze = file.Length;

						using (FileStream fs = System.IO.File.Create(filename))
						{
							file.CopyTo(fs);
							fs.Flush();
						}

						linkCarousel = new LinkCarousel();

						linkCarousel.IDLINK = link;
						linkCarousel.IMAGEN = ContentDispositionHeaderValue
										.Parse(file.ContentDisposition)
										.FileName
										.ToString()
										.Trim('"');

						using (var db = new DatabaseContext())
						{
							if (!(db.linkCarouselDbSet.Where(x => x.ID == linkCarousel.ID && x.IDLINK == linkCarousel.IDLINK).Count() > 0))
							{
								db.Add(linkCarousel);
								var count2 = db.SaveChanges();
							}
							else
							{
								//output = "existe una imagen exitosamente";
							}
						}
					}

					foreach (LinkCarousel key in linkCarToDelete)
					{
						using (var db = new DatabaseContext())
						{
							db.Remove(key);
							db.SaveChanges();

							string filename = Path.Combine(hostingEnv.WebRootPath, "temp", "link", "perfiles", link.ToString(), key.IMAGEN);
							if (System.IO.File.Exists(filename))
							{
								System.IO.File.Delete(filename);
							}
						}
					}

					output = "imagenes guardadas exitosamente";
				
			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
				success = "danger";
			}

			return Json(new { data = output, success = success });
		}

		[HttpPost("/api/saveLinkCV/{link?}")]
		public ActionResult saveLinkCV(int link)
		{
			string output = "";
			string success = "success";
			string fileNameImagen = "";

			var links = Request.Form["linkurl"];
			var files = Request.Form.Files;

			Link linktoSave = Newtonsoft.Json.JsonConvert.DeserializeObject<Link>(links);

			try
			{
				//Logica para crear imagenes del carousel
				if (!Directory.Exists(Path.Combine(hostingEnv.WebRootPath, "temp", "link", "perfiles", link.ToString())))
				{
					Directory.CreateDirectory(Path.Combine(hostingEnv.WebRootPath, "temp", "link", "perfiles", link.ToString()));
				}

				foreach (var file in files)
				{
					var cvfileNameImagen = "";
					var cvfilename = ContentDispositionHeaderValue.Parse(file.ContentDisposition).FileName.ToString().Trim('"');
					cvfilename = Path.Combine(hostingEnv.WebRootPath, "temp", "link", "perfiles", link.ToString(), cvfilename);
					cvfileNameImagen = cvfilename;
					var sieze = file.Length;

					using (FileStream fs = System.IO.File.Create(cvfilename))
					{
						file.CopyTo(fs);
						fs.Flush();
					}

					string root = _options.Value.url_web;
					linktoSave.cv = root + "/docscv/" +linktoSave.ID +"/"+ ContentDispositionHeaderValue.Parse(file.ContentDisposition).FileName.ToString().Trim('"'); ;

					using (var db = new DatabaseContext())
					{
						db.Update(linktoSave);
						output = "Guardado exitosamente";

						var count = db.SaveChanges();
					}
				}

				output = "Curriculum guardado exitosamente";

			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
				success = "danger";
			}

			return Json(new { data = output, success = success });
		}

		[HttpPost("/api/saveLinkARCHIVO/{link?}")]
		public ActionResult saveLinkARCHIVO(int link)
		{
			string output = "";
			string success = "success";
			string fileNameImagen = "";

			var links = Request.Form["linkurl"];
			var files = Request.Form.Files;

			Link linktoSave = Newtonsoft.Json.JsonConvert.DeserializeObject<Link>(links);

			try
			{
				//Logica para crear imagenes del carousel
				if (!Directory.Exists(Path.Combine(hostingEnv.WebRootPath, "temp", "link", "perfiles", link.ToString())))
				{
					Directory.CreateDirectory(Path.Combine(hostingEnv.WebRootPath, "temp", "link", "perfiles", link.ToString()));
				}

				foreach (var file in files)
				{
					var archivofileNameImagen = "";
					var archivofilename = ContentDispositionHeaderValue.Parse(file.ContentDisposition).FileName.ToString().Trim('"');
					archivofilename = Path.Combine(hostingEnv.WebRootPath, "temp", "link", "perfiles", link.ToString(), archivofilename);
					archivofileNameImagen = archivofilename;
					var sieze = file.Length;

					using (FileStream fs = System.IO.File.Create(archivofilename))
					{
						file.CopyTo(fs);
						fs.Flush();
					}

					string root = _options.Value.url_web;
					linktoSave.archivo = root + "/docscv/" + linktoSave.ID + "/" + ContentDispositionHeaderValue.Parse(file.ContentDisposition).FileName.ToString().Trim('"'); ;

					using (var db = new DatabaseContext())
					{
						db.Update(linktoSave);
						output = "Guardado exitosamente";

						var count = db.SaveChanges();
					}
				}

				output = "Archivo guardado exitosamente";

			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
				success = "danger";
			}

			return Json(new { data = output, success = success });
		}

		public Link CreateVCF (Link link , string imagenPath)
		{
			string vcf_name= link.nombres.ToLower() + System.DateTime.Now.ToString("MMddyyHHmmss");
			link.vcf = vcf_name;
			//link.nombres = Regex.Replace(link.nombres.Normalize(NormalizationForm.FormD), @"[^a-zA-z0-9 ]+", "");
			//link.especialidad = Regex.Replace(link.especialidad.Normalize(NormalizationForm.FormD), @"[^a-zA-z0-9 ]+", "");

			byte[] imgdata = new byte[0];

			if (link.imagen != "")
			{
				imgdata = System.IO.File.ReadAllBytes(Path.Combine(hostingEnv.WebRootPath, "temp", "link", link.imagen));
			}


			string path3 = Path.Combine(hostingEnv.WebRootPath, "links", "vcfs" , vcf_name + "3.0.vcf" );
			string path4 = Path.Combine(hostingEnv.WebRootPath, "links", "vcfs", vcf_name + "4.0.vcf");

			if (System.IO.File.Exists(path3))
			{
				System.IO.File.Delete(path3);
			}

			if (!System.IO.File.Exists(path3))
			{
				// Create a file to write to.
				using (StreamWriter sw = System.IO.File.CreateText(path3))
				{
					sw.WriteLine("BEGIN:VCARD");
					sw.WriteLine("VERSION:3.0"); 
					sw.WriteLine("N:" + Regex.Replace(link.nombres.Normalize(NormalizationForm.FormD), @"[^a-zA-z0-9 ]+", ""));
					sw.WriteLine("FN:" + Regex.Replace(link.nombres.Normalize(NormalizationForm.FormD), @"[^a-zA-z0-9 ]+", ""));
					sw.WriteLine("TEL;WORK:" + link.tel);
					if (link.tel2 != "")
					{
						sw.WriteLine("TEL;WORK:" + link.tel2);
					}
					if (link.whatsapp != "")
					{
						sw.WriteLine("TEL;WORK:" + link.whatsapp);
					}
					if (link.sms != "")
					{
						sw.WriteLine("TEL;WORK:" + link.sms);
					}
					sw.WriteLine("EMAIL;PREF;EMAIL:" + link.correo);
					sw.WriteLine("TITLE:" + Regex.Replace(link.especialidad.Normalize(NormalizationForm.FormD), @"[^a-zA-z0-9 ]+", ""));
					if (link.facebook != "")
					{
						sw.WriteLine("URL:" + string.Format("https://www.facebook.com/{0}", link.facebook));
					}
					if (link.instagram != "")
					{
						sw.WriteLine("URL:" + string.Format("https://www.instagram.com/{0}", link.instagram));
					}
					if (link.doctoralia != "")
					{
						sw.WriteLine("URL:" + link.doctoralia);
					}
					if (link.messenger != "")
					{
						sw.WriteLine("URL:" + string.Format("https://m.me/{0}", link.messenger));
					}
					if (link.Youtube != "")
					{
						sw.WriteLine("URL:" + link.Youtube);
					}
					if (link.Twitter != "")
					{
						sw.WriteLine("URL:" + string.Format("https://twitter.com/{0}", link.Twitter));
					}
					if (link.Linkedin != "")
					{
						sw.WriteLine("URL:" + link.Linkedin);
					}
					if (link.Tiktok != "")
					{
						sw.WriteLine("URL:" + string.Format("https://www.tiktok.com/@{0}", link.Tiktok));
					}
					if (link.Telegram != "")
					{
						sw.WriteLine("URL:" + string.Format("https://t.me/{0}", link.Telegram));
					}
					if (link.Paypal != "")
					{
						sw.WriteLine("URL:" + string.Format("https://paypal.me/{0}", link.Paypal));
					}
					if (link.paginaWeb != "")
					{
						sw.WriteLine("URL:" + link.paginaWeb);
					}
					if (link.customlink != "")
					{
						sw.WriteLine("URL:" + link.customlink);
					}
					if (link.dynamiclink != "")
					{
						sw.WriteLine("URL:" + link.dynamiclink);
					}
					sw.WriteLine("PHOTO;ENCODING=BASE64;TYPE=:" + Convert.ToBase64String(imgdata));
					sw.WriteLine("END:VCARD");
				}
			}


			if (System.IO.File.Exists(path4))
			{
				System.IO.File.Delete(path4);
			}


			if (!System.IO.File.Exists(path4))
			{
				// Create a file to write to.
				using (StreamWriter sw = System.IO.File.CreateText(path4))
				{
					sw.WriteLine("BEGIN:VCARD");
					sw.WriteLine("VERSION:4.0");
					sw.WriteLine("N:" + Regex.Replace(link.nombres.Normalize(NormalizationForm.FormD), @"[^a-zA-z0-9 ]+", ""));
					sw.WriteLine("FN:" + Regex.Replace(link.nombres.Normalize(NormalizationForm.FormD), @"[^a-zA-z0-9 ]+", ""));
					sw.WriteLine("TEL;WORK:" + link.tel);
					if (link.tel2 != "")
					{
						sw.WriteLine("TEL;WORK:" + link.tel2);
					}
					if (link.whatsapp != "")
					{
						sw.WriteLine("TEL;WORK:" + link.whatsapp);
					}
					if (link.sms != "")
					{
						sw.WriteLine("TEL;WORK:" + link.sms);
					}
					sw.WriteLine("EMAIL;PREF;EMAIL:" + link.correo);
					sw.WriteLine("TITLE:" + Regex.Replace(link.especialidad.Normalize(NormalizationForm.FormD), @"[^a-zA-z0-9 ]+", ""));
					if (link.facebook != "")
					{
						sw.WriteLine("URL:" + string.Format("https://www.facebook.com/{0}", link.facebook));
					}
					if (link.instagram != "")
					{
						sw.WriteLine("URL:" + string.Format("https://www.instagram.com/{0}", link.instagram));
					}
					if (link.doctoralia != "")
					{
						sw.WriteLine("URL:" + link.doctoralia);
					}
					if (link.messenger != "")
					{
						sw.WriteLine("URL:" + string.Format("https://m.me/{0}", link.messenger));
					}
					if (link.Youtube != "")
					{
						sw.WriteLine("URL:" + link.Youtube);
					}
					if (link.Twitter != "")
					{
						sw.WriteLine("URL:" + string.Format("https://twitter.com/{0}", link.Twitter));
					}
					if (link.Linkedin != "")
					{
						sw.WriteLine("URL:" + link.Linkedin);
					}
					if (link.Tiktok != "")
					{
						sw.WriteLine("URL:" + string.Format("https://www.tiktok.com/@{0}", link.Tiktok));
					}
					if (link.Telegram != "")
					{
						sw.WriteLine("URL:" + string.Format("https://t.me/{0}", link.Telegram));
					}
					if (link.Paypal != "")
					{
						sw.WriteLine("URL:" + string.Format("https://paypal.me/{0}", link.Paypal));
					}
					if (link.paginaWeb != "")
					{
						sw.WriteLine("URL:" + link.paginaWeb);
					}
					if (link.customlink != "")
					{
						sw.WriteLine("URL:" + link.customlink);
					}
					if (link.dynamiclink != "")
					{
						sw.WriteLine("URL:" + link.dynamiclink);
					}
					sw.WriteLine("PHOTO;ENCODING=BASE64;TYPE=:" + Convert.ToBase64String(imgdata));
					sw.WriteLine("END:VCARD");
				}
			}

			return link;
		}

		[HttpPost("/api/deleteLink")]
		public ActionResult deleteLink()
		{
			string output;
			string success = "success";
			Link linkToDelete = Newtonsoft.Json.JsonConvert.DeserializeObject<Link>(Request.Form["link"]);

			try
			{
				using (var db = new DatabaseContext())
				{
					db.Remove(linkToDelete);
					var count = db.SaveChanges();

					output = "Eliminado exitosamente";
				}
			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
				success = "danger";
			}

			return Json(new { data = output, success = success });
		}

		[HttpPost("/api/saveviews")]
		public ActionResult saveviews()
		{
			string output="";
			string success = "success";
			Link link = Newtonsoft.Json.JsonConvert.DeserializeObject<Link>(Request.Form["link"]);
			int linkviews = 0;
			if (link.views != null)
			{
				linkviews = Convert.ToInt32(link.views.ToString());

			}
			else
			{
				linkviews = 0;
			}


			linkviews = linkviews + 1;
			link.views = linkviews.ToString();

			try
			{
				using (var db = new DatabaseContext())
				{
					db.Update(link);
					var count = db.SaveChanges();
					output = link.views.ToString();
				}
			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
				success = "danger";
			}

			return Json(new { data = output, success = success });
		}

		private static Random random = new Random();
		public string RandomString(int length)
		{
			const string chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
			return new string(Enumerable.Repeat(chars, length)
			  .Select(s => s[random.Next(s.Length)]).ToArray());
		}

		public string RandomNumber(int length)
		{
			const string chars = "0123456789";
			return new string(Enumerable.Repeat(chars, length)
			  .Select(s => s[random.Next(s.Length)]).ToArray());
		}

		[HttpGet("/api/insertRecords")]
		public string insertRecords()
		{
			string output = "";
			const string chars = "ABCDEF0123456789";

			try
			{
				for (int i = 1; i <= 1000; i++)
				{
					string codigoActivacion = RandomString(4);



					Link link = new Link();
					link.imagen = "mevica.jpg";
					link.dynamiclink = "https://www.mevica.mx/miperfil.html?linkid=" + i;
					link.ubicacionPerfil = "merida";
					link.codigoactivacion = codigoActivacion;

					using (var db = new DatabaseContext())
					{
						db.Add(link);
						var count = db.SaveChanges();
					}
				}
			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
			}

			return output;
		}

		[HttpGet("/api/updateActivateNumberRecords")]
		public string updateActivateNumberRecords()
		{
			string output = "";
			List<Link> links = new List<Link>();

			try
			{
				using (var db = new DatabaseContext())
				{
					links = db.linksDbSet.ToList<Link>();

					foreach (Link lin in links)
					{
						string codigoActivacion = RandomNumber(4);
						lin.codigoactivacion = codigoActivacion;
						db.Update(lin);
						var count = db.SaveChanges();
					}
				}

				output = "Actualizacion realizada exitosamente para los " + links.Count + " records";
			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
			}

			return output;
		}

	}
}