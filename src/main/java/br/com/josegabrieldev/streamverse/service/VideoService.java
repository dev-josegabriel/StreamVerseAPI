
package br.com.josegabrieldev.streamverse.service;

import java.util.List;

import br.com.josegabrieldev.streamverse.model.Conteudo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import br.com.josegabrieldev.streamverse.model.Video;
import br.com.josegabrieldev.streamverse.repository.VideoRepository;

@Service
@RequiredArgsConstructor
public class VideoService {

	private final VideoRepository videoRepository;
	private final ConteudoService conteudoService;

	public Video buscarPorId(Long id) {
		return videoRepository.findById(id).orElse(null);
	}

	public List<Video> listar(Long conteudoId) {
		return videoRepository.findByConteudoIdOrderByTemporadaAscNumeroAsc(conteudoId);
	}

	public Video cadastrar(Long conteudoId, Video video) {

		Conteudo conteudo = conteudoService.buscarPorId(conteudoId);

		if (conteudo ==  null) {
			return null;
		}

		video.setConteudo(conteudo);
		return videoRepository.save(video);
	}

	public Video atualizar(Long id, Video dados) {

		Video video = videoRepository.findById(id).orElse(null);

		if (video == null) {
			return null;
		}

		video.setTitulo(dados.getTitulo());
		video.setTemporada(dados.getTemporada());
		video.setNumero(dados.getNumero());
		video.setUrlYoutube(dados.getUrlYoutube());
		video.setFimAberturaSegundos(dados.getFimAberturaSegundos());

		return videoRepository.save(video);
	}

	public boolean excluir(Long id) {

		if (!videoRepository.existsById(id)) {
			return false;
		}

		videoRepository.deleteById(id);

		return true;
	}

	public Video atualizarProgresso(Long id, Integer segundosAssistidos) {

		Video video = videoRepository.findById(id).orElse(null);

		if (video == null) {
			return null;
		}

		video.setSegundosAssistidos(segundosAssistidos);

		return videoRepository.save(video);
	}
}
