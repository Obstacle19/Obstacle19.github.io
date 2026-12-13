function toggleblock(blockId)
{
   var block = document.getElementById(blockId);
   if (block.style.display == 'none') {
    block.style.display = 'block' ;
   } else {
    block.style.display = 'none' ;
   }
}

function hideblock(blockId)
{
   var block = document.getElementById(blockId);
   block.style.display = 'none' ;
}

// Empty links are placeholders until the publication URLs are available.
document.addEventListener('click', function (event) {
  if (event.target.closest('a[href=""]')) {
    event.preventDefault();
  }
});
