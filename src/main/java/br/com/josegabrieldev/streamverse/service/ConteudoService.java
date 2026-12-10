package br.com.josegabrieldev.streamverse.service;

import br.com.josegabrieldev.streamverse.model.Conteudo;
import br.com.josegabrieldev.streamverse.repository.ConteudoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ConteudoService {

	private final ConteudoRepository conteudoRepository;

	// buscarPorId()
	public Conteudo buscarPorId(Long id) {
		return conteudoRepository.findById(id).orElse(null);
	}

	// listar()
	public List<Conteudo> listar() {
		return conteudoRepository.findAll();
	}

	// cadastrar()
	public Conteudo cadastrar(Conteudo conteudo) {
		return conteudoRepository.save(conteudo);
	}

	// atualizar()
	public Conteudo atualizar(Long id, Conteudo dados) {
		Conteudo novoConteudo = conteudoRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("Conteúdo não encontrado com o ID: " + id));

		novoConteudo.setTitulo(dados.getTitulo());
		novoConteudo.setDescricao(dados.getDescricao());
		novoConteudo.setTipo(dados.getTipo());
		novoConteudo.setGenero(dados.getGenero());
		novoConteudo.setUrlCapa(dados.getUrlCapa());
		novoConteudo.setUrlBanner(dados.getUrlBanner());

		return conteudoRepository.save(novoConteudo);
	}

	// deletar()
	public boolean deletar(Long id) {
		if (conteudoRepository.existsById(id)) {
			conteudoRepository.deleteById(id);
			return true;
		} else {
			throw new RuntimeException("Conteúdo não encontrado com o ID: " + id);
		}
	}

}
