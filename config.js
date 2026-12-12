window.SP_ID='9cebe0d51a5048a1a5edb3a4c8501bf5';
/* Retire les golfs sans nom (identifiant Wikidata brut) */
(function(){
  function clean(){try{var c=JSON.parse(localStorage.getItem('golfs'));if(c&&c.list){var n=c.list.filter(function(g){return !/^Q\d+$/.test(g.n)});if(n.length!==c.list.length){c.list=n;localStorage.setItem('golfs',JSON.stringify(c))}}}catch(e){}}
  clean();setInterval(clean,3000);
})();
