using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using System.IO;
using Microsoft.AspNetCore.DataProtection;
using Microsoft.AspNetCore.Http.Features;
using Microsoft.Extensions.Options;
using Microsoft.Extensions.FileProviders;

namespace MevicaWeb
{
	public class Startup
	{
		public IConfigurationRoot Configuration { get; }
		public Startup(IHostingEnvironment env)
		{
			var builder = new ConfigurationBuilder()
				.SetBasePath(env.ContentRootPath)
				.AddJsonFile("appsettings.json", optional: false, reloadOnChange: true)
				.AddJsonFile($"appsettings.{env.EnvironmentName}.json", optional: true)
				.AddEnvironmentVariables();
			Configuration = builder.Build();

			using (var db = new DatabaseContext())
			{
				db.Database.EnsureCreated();
			}
		}

		// This method gets called by the runtime. Use this method to add services to the container.
		// For more information on how to configure your application, visit https://go.microsoft.com/fwlink/?LinkID=398940
		public void ConfigureServices(IServiceCollection services)
		{
			services.AddOptions();
			services.AddSingleton<IConfiguration>(Configuration);
			services.Configure<Options>(Configuration.GetSection("Options"));
			services.AddMvc();
			services.AddEntityFrameworkSqlite().AddDbContext<DatabaseContext>();
			services.AddSession();
			services.AddDataProtection()
			.SetApplicationName("my application")
			.PersistKeysToFileSystem(new DirectoryInfo(Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "temp", "temp-keys")));

			services.Configure<FormOptions>(x =>
			{
				x.ValueLengthLimit = int.MaxValue;
				x.MultipartBodyLengthLimit = int.MaxValue; // In case of multipart

			});
		}

		// This method gets called by the runtime. Use this method to configure the HTTP request pipeline.
		public void Configure(IApplicationBuilder app, IHostingEnvironment env, ILoggerFactory loggerFactory)
		{
			app.UseSession();
			app.UseDefaultFiles();
			app.UseStaticFiles();
			app.UseStaticFiles(new StaticFileOptions()
			{
				ServeUnknownFileTypes = true,
				FileProvider = new PhysicalFileProvider(Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "links" ,  "vcfs")),
				RequestPath = new PathString("/Download")
			});
			app.UseDirectoryBrowser();
			app.UseDirectoryBrowser(new DirectoryBrowserOptions()
			{
				FileProvider = new PhysicalFileProvider(Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "temp", "link", "perfiles")),
				RequestPath = new PathString("/docscv"),

			});
			app.UseStaticFiles(new StaticFileOptions()
			{
				ServeUnknownFileTypes = true,
				FileProvider = new PhysicalFileProvider(Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "temp", "link", "perfiles")),
				RequestPath = new PathString("/docscv")
			});
			loggerFactory.AddConsole(Configuration.GetSection("Logging"));
			loggerFactory.AddDebug();

			app.UseMvc();
		}
	}
}
