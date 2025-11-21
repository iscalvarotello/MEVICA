using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace MevicaWeb
{
	public class Options
	{
		public string direccion { get; set; }

		public string telefono { get; set; }

		public string ciudad { get; set; }

		public string estado { get; set; }

		public string pais { get; set; }

		public string email { get; set; }

		public string googlemaps { get; set; }

		public string horario { get; set; }

		public string web { get; set; }

		public string contactemail { get; set; }
		public string contactemail_user { get; set; }

		public string smtp { get; set; }

		public string smtp_port { get; set; }

		public string password { get; set; }

		public string ssls { get; set; }

		public string url_web { get; set; }


		public List<Blog> Blogs { get; set; }

		public List<Link> Links { get; set; }

		public List<string> Locations { get; set; }


	}
}
