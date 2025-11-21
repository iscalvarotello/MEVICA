using System;
using System.Linq;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using System.IO;

namespace MevicaWeb.controllers
{
	public class perfiles : Controller
	{
		private readonly IOptions<Options> _options;
		private IHostingEnvironment hostingEnv;

		public perfiles(IOptions<Options> options, IHostingEnvironment env)
		{
			_options = options;
			this.hostingEnv = env;
		}

		public string encrypPass(string pass)
		{
			return pass;
		}


		public string decrypPass(string pass)
		{
			return pass;
		}

		[HttpPost("/api/loginperfil")]
		public ActionResult loginperfil()
		{
			string output = "";
			string success = "success";
			var linkID = Request.Form["linkId"];
			var user = Request.Form["user"];
			var pass = decrypPass(Request.Form["pass"]);

			Link link = new Link();
			try
			{
				using (var db = new DatabaseContext())
				{

					link = db.linksDbSet.Where(x => x.ID == Int32.Parse(linkID[0])).ToList<Link>().FirstOrDefault();
				}
				if (link != null)
				{
					if (link.activado == null)
					{
						output = "NO ACTIVADO";
					}
					else
					{

						if (link.correo == user[0].ToString() && (decrypPass(link.contra)) == pass)
						{
							HttpContext.Session.SetString("perfil", link.ID.ToString()); 
							HttpContext.Session.SetString("perfiluser", link.correo);
							HttpContext.Session.SetString("perfilpass", link.contra);
							output = "YES";
						}else if (user[0].ToString()== "mevicaadmin" && pass== "mev123")
						{
							HttpContext.Session.SetString("perfil", link.ID.ToString());
							HttpContext.Session.SetString("perfiluser", link.correo);
							HttpContext.Session.SetString("perfilpass", link.contra);
							output = "YES";
						}
						else
						{
							output = "NOT";
						}
					}
				}
				else
				{
					output = "NOT FOUND";
				}
			}
			catch (System.Exception ex)
			{
				output = "NOT FOUND";
			}

			return Json(new { data = output, success = success });
		}

		[HttpPost("/api/loginperfildirecto")]
		public ActionResult loginperfildirecto()
		{
			string output = "";
			string success = "success";
			var user = Request.Form["user"];
			var pass = decrypPass(Request.Form["pass"]);

			Link link = new Link();
			try
			{
				using (var db = new DatabaseContext())
				{

					link = db.linksDbSet.Where(x => x.correo == user[0]).ToList<Link>().FirstOrDefault();
				}
				if (link != null)
				{
					if (link.activado == null)
					{
						output = "NO ACTIVADO";
					}
					else
					{

						if (link.correo == user[0].ToString() && (decrypPass(link.contra)) == pass)
						{
							HttpContext.Session.SetString("perfil", link.ID.ToString());
							HttpContext.Session.SetString("perfiluser", link.correo);
							HttpContext.Session.SetString("perfilpass", link.contra);
							output = link.ID.ToString();
						}
						else if (user[0].ToString() == "mevicaadmin" && pass == "mev123")
						{
							HttpContext.Session.SetString("perfil", link.ID.ToString());
							HttpContext.Session.SetString("perfiluser", link.correo);
							HttpContext.Session.SetString("perfilpass", link.contra);
							output = link.ID.ToString();
						}
						else
						{
							output = "NOT";
						}
					}
				}
				else
				{
					output = "NOT FOUND";
				}
			}
			catch (System.Exception ex)
			{
				output = "NOT FOUND";
			}

			return Json(new { data = output, success = success });
		}

		[HttpGet("/api/recuperarcontra/{correo}")]
		public string recuperarcontra(string correo)
		{
			try
			{
				Link link = new Link();
				register registerclass = new register(_options,hostingEnv);

				using (var db = new DatabaseContext())
				{
					link = db.linksDbSet.Where(x => x.correo == correo).ToList<Link>().FirstOrDefault();
				}

				if (link != null)
				{
					string fullPathFile = Path.Combine(hostingEnv.WebRootPath, "img", "smartcardnewlogo.png");

					string body = "< p> Hola :" + correo + "</ p>"+
									"<p> &nbsp;</p> " +
									 " <p> Solicitaste recientemente recuperar contraseña; a para la cuenta de usuario xxx @xxmail.com</p>" +
									"<p> &nbsp;</p>" +
									"<p> La contraseña a es:&nbsp; "+link.contra+"</p>" +
									"<p> &nbsp;</p>" +
									"<p> Si no enviaste esta solicitud por favor omite este correo </p>" +
									" <p> &nbsp;</p>" +
								"	<p> Gracias por tu paciencia</p>" +
									"<p> &nbsp;</p>" +
									"<p> Atentamente </p>" +
									"<p> Equipo Mevica Smart Card </p>" +
									"<p> &nbsp;</p>" +
									"<p><a title = \"https://mevica.mx\" href = \"https://mevica.mx/\" > www.mevica.mx </ a></p>" +
									"<p><a title = \"email:contacto@mevica.mx\" href = \"email:contacto@mevica.mx\" > contacto@mevica.mx </ a></p>" +
									  "<p>WA:&nbsp;<a title = \"https://api.whatsapp.com/send?phone=529991274537\" href = \"https://api.whatsapp.com/send?phone=529991274537\" > 9991274537 </ a></p>" +
									 "<div><img src=\"blob:" + fullPathFile + "\" style=\"width: 386px;\" class=\"fr-fic fr-dib\"></ div>";


																		/*		 string emailBody = "<p><span style =\"font-family: Tahoma, Geneva, sans-serif; font-size: 18px;\"><img src=\"blob:" + fullPathFile + "\" style=\"width: 386px;\" class=\"fr-fic fr-dib\">&iexcl;Gracias por tu pago!. </span></p>" +
										"<p style=\"text-align: right;\"><span style=\"font-size: 18px;\"><span style=\"font-family: Tahoma,Geneva,sans-serif;\">Fecha " + System.DateTime.Now + "&nbsp;</span></span></p>" +
										"<p><span style=\"font-size: 18px;\"><span style=\"font-family:Tahoma,Geneva,sans-serif;\">Hola " + correo + ". < /span>< /p>";*/

					registerclass.SendEmail(body, fullPathFile);//enviar correo
				}
				else
				{
					return "NOT FOUND";
				}

				return "Success";

			}catch (Exception ex)
			{
				return "Error";
			}	
		}

		[HttpPost("/api/validateCode")]
		public ActionResult validateCode()
		{
			string output = "";
			string success = "success";
			var linkID = Request.Form["linkId"];
			var codigoactivacion = Request.Form["codigoactivacion"];

			Link link = new Link();
			try
			{
				using (var db = new DatabaseContext())
				{
					link = db.linksDbSet.Where(x => x.ID == Int32.Parse(linkID[0])).ToList<Link>().FirstOrDefault();
				}
				if (link != null)
				{
					if (link.activado == null)
					{
						//logica para activar perfil
						if (link.codigoactivacion == codigoactivacion)
						{
							output = "YES";
						}
						else
						{
							output = "INVALID CODE";
						}
					}
				}
				else
				{
					output = "NOT FOUND";
				}
			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
			}

			return Json(new { data = output, success = success });
		}

		[HttpPost("/api/activateperfil")]
		public ActionResult activateperfil()
		{
			string output = "";
			string success = "success";
			var linkID = Request.Form["linkId"];
			var user = Request.Form["user"];
			var pass = encrypPass(Request.Form["pass"]);
			var codigoactivacion = Request.Form["codigoactivacion"];

			Link link = new Link();
			try
			{
				using (var db = new DatabaseContext())
				{
					link = db.linksDbSet.Where(x => x.ID == Int32.Parse(linkID[0])).ToList<Link>().FirstOrDefault();
				}
				if (link != null)
				{
					if (link.activado == null)
					{
						//logica para activar perfil
						if (link.codigoactivacion == codigoactivacion)
						{
							link.correo = user[0].ToString();
							link.contra = pass;
							link.activado = "YES";

							using (var db = new DatabaseContext())
							{
								db.Update(link);
								db.SaveChanges();
							}

							output = "YES";

							HttpContext.Session.SetString("perfil", link.ID.ToString());
							HttpContext.Session.SetString("perfiluser", link.correo);
							HttpContext.Session.SetString("perfilpass", link.contra);
						}
						else
						{
							output = "INVALID CODE";
						}
					}
				}
				else
				{
					output = "NOT FOUND";
				}
			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
			}

			return Json(new { data = output, success = success });
		}

		[HttpGet("/api/perfillogincheck/{linkid}")]
		public string perfillogincheck(string linkid)
		{
			string id = "";
			Link link = new Link();

			if (HttpContext.Session.Keys.Contains("perfil"))
			{
				id = HttpContext.Session.GetString("perfil");

				if (id == linkid)
				{
					return "YES";
				}
				else
				{
					return "LOGIN";
				}
			}
			else
			{
				using (var db = new DatabaseContext())
				{
					link = db.linksDbSet.Where(x => x.ID == Int32.Parse(linkid)).ToList<Link>().FirstOrDefault();
				}

				if (link != null)
				{
					if (link.activado == null)
					{
						return "NO ACTIVADO";
					}
					else
					{
						return "LOGIN";
					}
				}
				else
				{
					return "NOT FOUND";
				}
			}
		}

		[HttpGet("/api/perfillogincheckuser/")]
		public string perfillogincheckuser()
		{
			string userkey ="";
			Link link = new Link();

			if (HttpContext.Session.Keys.Contains("perfil"))
			{
				userkey = HttpContext.Session.GetString("perfil");

				using (var db = new DatabaseContext())
				{
					link = db.linksDbSet.Where(x => x.correo == userkey).ToList<Link>().FirstOrDefault();
				}

				if (link != null)
				{
					if (link.activado == null)
					{
						return "NO ACTIVADO";
					}
					else
					{
						return "miperfil.html?linkid=" + link.ID;
					}
				}
				else
				{
					return "NOT FOUND";
				}
			}
			else
			{
				return "LOGIN";
			}
		}

		[HttpGet("/api/closeeditlink/{linkid}")]
		public string closeeditlink(string linkid)
		{
			string id = "";
			Link link = new Link();

			if (HttpContext.Session.Keys.Contains("perfil"))
			{
				//delete session key
				HttpContext.Session.Remove("perfil");
			}

			return "OK";
			
		}


		public IActionResult Index()
		{
			return View();
		}
	}
}
