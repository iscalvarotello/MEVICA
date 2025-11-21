using System;
using System.Linq;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using Newtonsoft.Json;
using Microsoft.Net.Http.Headers;
using System.IO;
using Microsoft.AspNetCore.Hosting;
using System.Net.Mail;
using System.Net;
using System.Text;
using System.Security.Cryptography;
using System.Collections;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using System.Collections.Generic;
using System.Text.RegularExpressions;

namespace MevicaWeb.controllers
{
	public class register: Controller
	{
		private readonly IOptions<Options> _options;
		private IHostingEnvironment hostingEnv;

		

		public register(IOptions<Options> options, IHostingEnvironment env)
		{
			_options = options;
			this.hostingEnv = env;
		}

		[HttpPost("/api/sendEmailCustomer")]
		public ActionResult sendEmailCustomer()
		{
			string output = "";
			string success = "success";

			try
			{
				string[] keys = Request.Form.Keys.ToArray<string>();

				string email = Request.Form["emails"];
				string producto = Request.Form["producto"];
				string fullPathFile = Path.Combine(hostingEnv.WebRootPath, "img", "emailimg.png");


				string emailBody = "<p><span style =\"font-family: Tahoma, Geneva, sans-serif; font-size: 18px;\"><img src=\"blob:"+ fullPathFile + "\" style=\"width: 386px;\" class=\"fr-fic fr-dib\">&iexcl;Gracias por tu pago!. </span></p>" +
									"<p style=\"text-align: right;\"><span style=\"font-size: 18px;\"><span style=\"font-family: Tahoma,Geneva,sans-serif;\">Fecha " + System.DateTime.Now +"&nbsp;</span></span></p>" +
									"<p><span style=\"font-size: 18px;\"><span style=\"font-family:Tahoma,Geneva,sans-serif;\">Hola "+email +". Gracias por confiar en nosotros.&nbsp;</span></span></p> " +
									"<p><span style=\"font-size: 18px;\"><span style=\"font-family: Tahoma,Geneva,sans-serif;\">Te comentamos que hemos recibido correctamente el pago que haz realizado por concepto de&hellip; "+producto+ ".&nbsp;</span></span></p>" +
									"<p><span style=\"font-size: 18px;\"><span style=\"font-family: Tahoma,Geneva,sans-serif;\">Estamos procesando tu pedido.&nbsp;</span></span></p>" +
									"<p><span style=\"font-size: 18px;\"><span style=\"font-family: Tahoma,Geneva,sans-serif;\">&iexcl;Te avisaremos cuando todo este listo!&nbsp;</span></span></p> " +
								   "<p><span style=\"font-size: 18px;\"><span style=\"font-family:  Tahoma,Geneva,sans-serif;\">Para nosotros t&uacute; eres lo m&aacute;s importante, por lo que cualquier duda, comentario o sugerencia, lo puedes hacer en la secci&oacute;n de &ldquo;contacto&rdquo; del men&uacute; lateral de nuestra App.&nbsp;</span></span></p>" +
								   "<p><span style=\"font-size: 18px;\"><span style=\"font-family: Tahoma,Geneva,sans-serif;\"><br></span></span></p>" +
								   "<p><span style=\"font-family: Tahoma, Geneva, sans-serif; font-size: 18px;\">Saludos y gracias por confiar en Mevic&acirc;. ";

				SendEmail(emailBody, fullPathFile);

			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
				success = "danger";
			}

			return Json(new { data = output, success = success });
		}


		[HttpPost("/api/sendEmailInfo")]
		public ActionResult sendEmailInfo()
		{
			string output = "";
			string success = "success";
			string fullPathFile = "";

			try {
				
			string[] keys = Request.Form.Keys.ToArray<string>();

			string nombre_completo = Request.Form["nombre_completo"];
			string especialidad = Request.Form["especialidad"];
			string descripcion = Request.Form["descripcion"];
			string emails = Request.Form["emails"];
			string otrosemails = Request.Form["otrosemails"];
			string nombre_clinica1 = Request.Form["nombre_clinica1"];
			string direccion_clinica1 = Request.Form["direccion_clinica1"];
			string telefono_clinica1 = Request.Form["telefono_clinica1"];
			string horarios_clinica1 = Request.Form["horarios_clinica1"];
			string nombre_clinica2 = Request.Form["nombre_clinica2"];
			string direccion_clinica2 = Request.Form["direccion_clinica2"];
			string telefono_clinica2 = Request.Form["telefono_clinica2"];
			string horarios_clinica2 = Request.Form["horarios_clinica2"];
			string nombre_clinica3 = Request.Form["nombre_clinica3"];
			string direccion_clinica3 = Request.Form["direccion_clinica3"];
			string telefono_clinica3 = Request.Form["telefono_clinica3"];
			string horarios_clinica3 = Request.Form["horarios_clinica3"];
			string facebook = Request.Form["facebook"];
			string instagram = Request.Form["instagram"];
			string otra_red = Request.Form["otra_red"];
			string paginaweb = Request.Form["paginaweb"];
			string servicios = Request.Form["servicios"];
			string enfermedadestratadas = Request.Form["enfermedadestratadas"];
			string celular = Request.Form["celular"];
			string comentario = Request.Form["comentario"];

			//Subiendo la Imagen
			if (Request.Form.Files.Count > 0)
			{
				var file = Request.Form.Files[0];
				
				if (file.Length > 0)
				{
					string fileName = ContentDispositionHeaderValue.Parse(file.ContentDisposition).FileName.ToString().Trim('"');
					fullPathFile = Path.Combine(hostingEnv.WebRootPath, "temp", fileName);
					using (var stream = new FileStream(fullPathFile, FileMode.Create))
					{
						file.CopyTo(stream);
					}
				}
			}

				string emailBody = "<h2>Datos Personales </h2>" +
									"<p>--------------------------------- </p>" +
									"<p><b>Nombre Completo del Especialista : </b>" + nombre_completo + " </p>" +
									"<p><b>Especialidad : </b>" + especialidad + "</p>" +
									"<p><b>Breve Descripción : </b>" + descripcion + "</p>" + 
									"<p><b>Correo Electrónico para el registro : </b>" + emails + "</p>" +
									"<p><b>Otros Emails : </b>" + otrosemails + "</p><br/>" +


									"<h2> UBICACIÓN DE CONSULTA (1) </h2>" + 
									"<p> --------------------------------- " + "</p>" +
									"<p><b>Nombre de la Clínica/Hospital (1) </b>: " + nombre_clinica1 + "</p>" +
									"<p><b>Dirección. : </b>" + direccion_clinica1 + "</p>" +
									"<p><b>Teléfono (s) de contacto : </b>" + telefono_clinica1 + "</p>" +
									"<p><b>Horarios de Atención : </b>" + horarios_clinica1 + "</p><br/>" +

									"<h2>UBICACIÓN DE CONSULTA (2) </h2>" +
									"<p>--------------------------------- " + "</p>" +
									"<p><b>Nombre de la Clínica/Hospital (2) </b>: " + nombre_clinica2 + "</p>" +
									"<p><b>Dirección : </b>" + direccion_clinica2 + "</p>" +
									"<p><b>Teléfono (s) de contacto : </b>" + telefono_clinica2 + "</p>" +
									"<p><b>Horarios de Atención : </b>" + horarios_clinica2 + "</p><br/>" +

									"<h2>UBICACIÓN DE CONSULTA (3) </h2>" +
									"<p>--------------------------------- " + "</p>" +
									"<p><b>Nombre de la Clínica/Hospital (3) </b>: " + nombre_clinica3 + "</p>" +
									"<p><b>Dirección : </b>" + direccion_clinica3 + "</p>" +
									"<p><b>Teléfono (s) de contacto : </b>" + telefono_clinica3 + "</p>" +
									"<p><b>Horarios de Atención : </b>" + horarios_clinica3 + "</p><br/>" +

									"<h2>REDES SOCIALES / WEB </h2>" + 
									"<p>--------------------------------- " + "</p>" +
									"<p><b>Facebook : </b>" + facebook + "</p>" +
									"<p><b>Instagram : </b>" + instagram + "</p>" +
									"<p><b>Otra : </b>" + otra_red + "</p>" +
									"<p><b>Pagina Web : </b>" + paginaweb + "</p><br/>" +

									"<p><h2>SERVICIOS / PROCEDIMIENTOS </h2>" + 
									"<p> --------------------------------- " + "</p>" +
									"<p><b>Servicios o procedimientos que realizas : </b>" + servicios + "</p>" +
									"<p><b>Enfermedades Tratadas. (Opcional) : </b>" + enfermedadestratadas + "</p><br/>" +

									"<p><h2>ULTIMOS PASOS </h2>" + "" +
									"<p>--------------------------------- " + "</p>" +
									"<p><b>Número Celular : </b>" + celular + "</p>" +
									"<p><b>¿ALGÚN COMENTARIO? : </b>" + comentario + "</p>"; 


									SendEmail(emailBody , fullPathFile);
								

				output = "Registro exitoso";
			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
				success = "danger";
			}

			return Json(new { data = output, success = success });
		}


		[HttpPost("/api/sendEmailContact")]
		public ActionResult sendEmailContact()
		{
			string output = "";
			string success = "success";

			try
			{
				string[] keys = Request.Form.Keys.ToArray<string>();

				string contactoemail = Request.Form["email"];
				string contactonombre = Request.Form["nombre"];
				string asunto = Request.Form["asunto"];
				string mensaje = Request.Form["mensaje"];
				//string fullPathFile = , "img", "emailimg.png");


				string emailBody = "<p>Hola, te contacto un nuevo cliente:</p>" +
									"<p>Nombre: " + contactonombre + " </p> " +
									"<p>Email: " + contactoemail + " </p> "  + 
									"<p>Asunto: " + asunto + " </p> " +
									"<p>Mensaje: "+ mensaje + " </p> ";

				SendEmail(emailBody, "");

				output = "Tu mensaje fue enviado exitosamente, muy pronto alguien se pondra en contacto contigo";

			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
				success = "danger";
			}

			return Json(new { data = output, success = success });
		}

		//sendEmailContact


		[HttpGet("/api/getBlogs")]
		public string getBlogs()
		{
			string output = "";
			try
			{
				using (var db = new DatabaseContext())
				{
					_options.Value.Blogs = db.blogDbSet.ToList<Blog>();
					output = JsonConvert.SerializeObject(_options.Value.Blogs);
				}
				/*if (System.IO.File.Exists(Path.Combine(hostingEnv.ContentRootPath, "blogs.json")))
				{
					using (StreamReader file = System.IO.File.OpenText(Path.Combine(hostingEnv.ContentRootPath, "blogs.json")))
					using (JsonTextReader reader = new JsonTextReader(file))
					{
						JObject o2 = (JObject)JToken.ReadFrom(reader);
						output = JsonConvert.SerializeObject(o2);
					}
					
				}*/

			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
			}

			return output;
		}

		[HttpGet("/api/getBlogsFiltered/{blog?}")]
		public string getBlogsFiltered(int blog)
		{
			string output = "";
			try
			{
				using (var db = new DatabaseContext())
				{
					_options.Value.Blogs = db.blogDbSet.Where(x => x.ID == blog).ToList<Blog>();
					output = JsonConvert.SerializeObject(_options.Value.Blogs);
				}
				/*if (System.IO.File.Exists(Path.Combine(hostingEnv.ContentRootPath, "blogs.json")))
				{
					using (StreamReader file = System.IO.File.OpenText(Path.Combine(hostingEnv.ContentRootPath, "blogs.json")))
					using (JsonTextReader reader = new JsonTextReader(file))
					{
						JObject o2 = (JObject)JToken.ReadFrom(reader);
						output = JsonConvert.SerializeObject(o2);
					}
					
				}*/

			}
			catch (System.Exception ex)
			{
				output = String.Format("ERROR executing program : {0}", ex.Message);
			}

			return output;
		}

		[HttpPost("/api/saveBlog")]
		public ActionResult saveBlog()
		{
			string output = "";
			string success = "success";

			var files = Request.Form.Files;
			string[] keys = Request.Form.Keys.ToArray<string>();
			var blogs = Request.Form["blog"];

			Blog blog = Newtonsoft.Json.JsonConvert.DeserializeObject<Blog>(blogs);
			bool isEdit = Boolean.Parse(Request.Form["isEditBlog"]);
			try
			{
				if (Request.Form.Files.Count > 0)
				{
					var file = Request.Form.Files[0];

					if (file.Length > 0)
					{
						var filename = ContentDispositionHeaderValue.Parse(file.ContentDisposition).FileName.ToString().Trim('"');
						filename = Path.Combine(hostingEnv.WebRootPath, "temp", "blog", filename);
						var sieze = file.Length;

						using (FileStream fs = System.IO.File.Create(filename))
						{
							file.CopyTo(fs);
							fs.Flush();
						}

						blog.imagen = ContentDispositionHeaderValue.Parse(file.ContentDisposition).FileName.ToString().Trim('"');
					}
				}

				//Crear rutina para crear pagina del blog.
				//Copiar html y guardarlo con el nombre del blog blog1_tilecut5words

				int lengthtitle = 0;
				if (blog.titulo.Length >= 30)
				{
					lengthtitle = 29;
				}else
				{
					lengthtitle = blog.titulo.Length - 1;
				}

				int blog_ID = 0;
				using (var db = new DatabaseContext())
				{
					if (db.blogDbSet.Count() > 0)
					{
						blog_ID = db.blogDbSet.Last().ID;
						blog_ID = blog_ID + 1;
					}
					else
					{
						blog_ID = 1;
					}
				}

				string blogHtmlName = "blog_" + blog.titulo.Substring(0, lengthtitle).Replace(" ",  "") + ".html";
				blogHtmlName = Regex.Replace(blogHtmlName, "[^a-zA-Z0-9_.]+", "", RegexOptions.Compiled);


				if (System.IO.File.Exists(Path.Combine(hostingEnv.WebRootPath, "blogs", blogHtmlName)))
				{
					System.IO.File.Delete(Path.Combine(hostingEnv.WebRootPath, "blogs", blogHtmlName));
				}

				int counter = 0;
				string line;

				// Read the file and display it line by line.  
				System.IO.StreamReader filetoRead =new System.IO.StreamReader(Path.Combine(hostingEnv.WebRootPath, "blogs", "blogtemplate.html"));
				StreamWriter newfile = new StreamWriter(Path.Combine(hostingEnv.WebRootPath, "blogs", blogHtmlName));
				while ((line = filetoRead.ReadLine()) != null)
				{
					if (line.Contains("property=\"og:url\""))
					{
						line = "<meta property=\"og:url\" content=\"https://www.mevica.mx/blogs/" + blogHtmlName + "?blogid=" + blog_ID +"\" />";

					}else if (line.Contains("property=\"og:title\""))
					{
						line = "<meta property=\"og:title\" content=\""+ blog.titulo + "\" />";
					}
					else if (line.Contains("property=\"og:description\""))
					{
						line = "<meta property=\"og:description\" content=\"" + blog.descripcion + "\" />";
					}
					else if (line.Contains("property=\"og:image\""))
					{
						line = "<meta property=\"og:image\" content=\"https://www.mevica.mx/temp/blog/" + blog.imagen + "\" />";
					}
					newfile.WriteLine(line);

					counter++;
				}

				newfile.Close();

				

				blog.html = blogHtmlName;

				using (var db = new DatabaseContext())
					{
						if (!isEdit)
						{
							if (!(db.blogDbSet.Where(x => x.titulo.ToUpper() == blog.titulo.ToUpper()).Count() > 0))
							{
								
								db.Add(blog);
								output = "Guardado exitosamente";
							}
							else
							{
								output = "Blog ya existe, cambie el titulo por favor";
								success = "danger";
							}
						}
						else
						{
							db.Update(blog);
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


		[HttpPost("UploadFiles")]
		[Produces("application/json")]
		public async Task<IActionResult> Post(List<IFormFile> files)
		{
			// Get the file from the POST request
			var theFile = HttpContext.Request.Form.Files.GetFile("file");

			// Get the server path, wwwroot
			string webRootPath = hostingEnv.WebRootPath;

			// Building the path to the uploads directory
			var fileRoute = Path.Combine(webRootPath, "uploads");

			// Get the mime type
			var mimeType = HttpContext.Request.Form.Files.GetFile("file").ContentType;

			// Get File Extension
			string extension = System.IO.Path.GetExtension(theFile.FileName);

			// Generate Random name.
			string name = Guid.NewGuid().ToString().Substring(0, 8) + extension;

			// Build the full path inclunding the file name
			string link = Path.Combine(fileRoute, name);

			// Create directory if it does not exist.
			FileInfo dir = new FileInfo(fileRoute);
			dir.Directory.Create();

			// Basic validation on mime types and file extension
			string[] imageMimetypes = { "image/gif", "image/jpeg", "image/pjpeg", "image/x-png", "image/png", "image/svg+xml" };
			string[] imageExt = { ".gif", ".jpeg", ".jpg", ".png", ".svg", ".blob" };

			try
			{
				if (Array.IndexOf(imageMimetypes, mimeType) >= 0 && (Array.IndexOf(imageExt, extension) >= 0))
				{
					// Copy contents to memory stream.
					Stream stream;
					stream = new MemoryStream();
					theFile.CopyTo(stream);
					stream.Position = 0;
					String serverPath = link;

					// Save the file
					using (FileStream writerFileStream = System.IO.File.Create(serverPath))
					{
						await stream.CopyToAsync(writerFileStream);
						writerFileStream.Dispose();
					}

					// Return the file path as json
					Hashtable imageUrl = new Hashtable();
					imageUrl.Add("link", "/uploads/" + name);

					return Json(imageUrl);
				}
				throw new ArgumentException("The image did not pass the validation");
			}

			catch (ArgumentException ex)
			{
				return Json(ex.Message);
			}
		}


		[HttpPost("/api/deleteBlog")]
		public ActionResult deleteBlog()
		{
			string output;
			string success = "success";
			Blog blogToDelete = Newtonsoft.Json.JsonConvert.DeserializeObject<Blog>(Request.Form["blog"]);

			try
			{
				using (var db = new DatabaseContext())
				{
					db.Remove(blogToDelete);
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

		[HttpPost("/api/saveContenidoBlog")]
		public ActionResult saveContenidoBlog()
		{
			string output;
			string success = "success";
			Blog blogToDelete = Newtonsoft.Json.JsonConvert.DeserializeObject<Blog>(Request.Form["blog"]);

			try
			{
				using (var db = new DatabaseContext())
				{
					db.Remove(blogToDelete);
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



		public void SendEmail(string htmlString, string attachmentPath)
		{
			try
			{
				MailMessage message = new MailMessage();
				SmtpClient smtp = new SmtpClient();
				message.From = new MailAddress(_options.Value.email);
				message.To.Add(new MailAddress(_options.Value.email));
				message.Subject = "Nuevo Registro medico";
				message.IsBodyHtml = true;
				message.Body = htmlString;
				if (attachmentPath != "")
				{ 
					System.Net.Mail.Attachment attachment;
					attachment = new System.Net.Mail.Attachment(attachmentPath);
					message.Attachments.Add(attachment);
				}
				smtp.Port = Int32.Parse(_options.Value.smtp_port);
				smtp.Host = _options.Value.smtp;
				//smtp.EnableSsl = Boolean.Parse(_options.Value.ssls);
				smtp.UseDefaultCredentials = false;
				
				smtp.Credentials = new NetworkCredential(_options.Value.contactemail_user, Decrypt(_options.Value.password));
				smtp.DeliveryMethod = SmtpDeliveryMethod.Network;
				smtp.Send(message);
			}
			catch (Exception ex) {
				throw ex;
			}
		}

		public static string Decrypt(string cipherText)
		{
			string EncryptionKey = "mevica123!*()";
			cipherText = cipherText.Replace(" ", "+");
			byte[] cipherBytes = Convert.FromBase64String(cipherText);
			using (Aes encryptor = Aes.Create())
			{
				Rfc2898DeriveBytes pdb = new Rfc2898DeriveBytes(EncryptionKey, new byte[] { 0x49, 0x76, 0x61, 0x6e, 0x20, 0x4d, 0x65, 0x64, 0x76, 0x65, 0x64, 0x65, 0x76 });
				encryptor.Key = pdb.GetBytes(32);
				encryptor.IV = pdb.GetBytes(16);
				using (MemoryStream ms = new MemoryStream())
				{
					using (CryptoStream cs = new CryptoStream(ms, encryptor.CreateDecryptor(), CryptoStreamMode.Write))
					{
						cs.Write(cipherBytes, 0, cipherBytes.Length);
						cs.Close();
					}
					cipherText = Encoding.Unicode.GetString(ms.ToArray());
				}
			}
			return cipherText;
		}

	}
}

