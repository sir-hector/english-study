/* Topic registry. Every data file calls GRAMMAR.add({...}) with one topic.
   Loaded as a plain <script> (no modules) so the app works from file://. */
window.GRAMMAR = {
  topics: [],
  add: function (t) { this.topics.push(t); }
};
