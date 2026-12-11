
package br.com.josegabrieldev.streamverse.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

@Entity
@Table(name = "tb_video")
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class Video {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String titulo;
	private Integer temporada;
	private Integer numero;
	private String urlYoutube;
	private Integer fimAberturaSegundos;
	private Integer segundosAssistidos = 0;

	@ManyToOne
	@OnDelete(action = OnDeleteAction.CASCADE)
	private Conteudo conteudo;

}
