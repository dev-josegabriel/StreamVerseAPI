package br.com.josegabrieldev.streamverse.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "tb_conteudo")
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class Conteudo {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	private String titulo;

	@Column(length = 1000)
	private String descricao;

	@Enumerated(EnumType.STRING)
	private TipoConteudo tipo;

	private String genero;

	@Column(name = "url_capa")
	private String urlCapa;

	@Column(name = "url_banner")
	private String urlBanner;
}
