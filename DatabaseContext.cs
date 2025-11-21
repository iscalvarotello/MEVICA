using Microsoft.EntityFrameworkCore;

namespace MevicaWeb
{
	public class DatabaseContext : DbContext
	{
		public DbSet<Blog> blogDbSet { get; set; }
		public DbSet<Link> linksDbSet { get; set; }
		public DbSet<LinkCarousel> linkCarouselDbSet { get; set; }
		public DbSet<Services> servicesDbSet { get; set; }

		public DbSet<linkResaltado> linkResaltadoDbSet { get; set; }

		private static bool _created = false;
		public DatabaseContext()
		{
			if (!_created)
			{
				_created = true;
				//Database.EnsureDeleted();
				Database.EnsureCreated();
			}
		}
		protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
		{
			optionsBuilder.UseSqlite("Filename=./blogs.db");
		}
	}
}
