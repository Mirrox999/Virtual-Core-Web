using System.ComponentModel.DataAnnotations;

namespace Virtual_Core_Web.Models
{
    public class Cliente
    {
        public int Id { get; set; }

        [Required(ErrorMessage = "El nombre es requerido")]
        public string Nombres { get; set; }

        [Required(ErrorMessage = "Los apellidos son requeridos")]
        public string Apellidos { get; set; }

        public string Comentario { get; set; }

        [Range(0, 5, ErrorMessage = "La calificación debe estar entre 0 y 5")]
        public int? Calificacion { get; set; }
    }
    public class Comentario
    {
        public string Texto { get; set; }

        [Range(0, 5, ErrorMessage = "La calificación debe estar entre 0 y 5")]
        public int? Calificacion { get; set; }
    }
}
