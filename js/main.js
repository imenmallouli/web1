document.addEventListener('DOMContentLoaded', () => {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.nav');
  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
    });
  }

  const quiz = document.querySelector('#quiz-form');
  if (quiz) {
    quiz.addEventListener('submit', (event) => {
      event.preventDefault();
      const answers = ['header', 'href', 'main', 'color', 'ul', 'button', '.carte', 'src', 'alt', 'addEventListener'];
      const questions = [
        'Quelle balise représente l’en-tête visible d’une page ?',
        'Quel attribut indique la destination d’un lien ?',
        'Quelle balise contient le contenu principal ?',
        'Quelle propriété CSS règle la couleur du texte ?',
        'Quelle balise crée une liste non ordonnée ?',
        'Quelle balise crée un bouton ?',
        'Quel sélecteur CSS cible la classe « carte » ?',
        'Quel attribut donne le chemin d’une image ?',
        'Quel attribut fournit un texte alternatif à une image ?',
        'Quelle méthode JavaScript permet d’écouter un événement ?'
      ];
      let score = 0;
      const corrections = answers.map((answer, index) => {
        const choice = quiz.querySelector('input[name="q' + (index + 1) + '"]:checked');
        const correct = Boolean(choice && choice.value === answer);
        if (correct) score += 1;
        return '<li class="' + (correct ? 'correct' : 'incorrect') + '"><strong>' + (index + 1) + '.</strong> ' + questions[index] + ' — ' + (correct ? 'Correct' : 'Réponse : ' + answer) + '</li>';
      });
      const result = document.querySelector('#quiz-result');
      result.innerHTML = '<h2>Votre score : ' + score + ' / ' + answers.length + '</h2><p>' + (score >= 8 ? 'Très bien !' : score >= 5 ? 'Bon début, continuez à pratiquer.' : 'Relisez les notions et réessayez.') + '</p><h3>Correction</h3><ol>' + corrections.join('') + '</ol>';
      result.focus();
    });
  }
});
