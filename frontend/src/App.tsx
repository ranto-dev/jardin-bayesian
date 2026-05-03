import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Leaf,
  Droplets,
  Sun,
  AlertCircle,
  CheckCircle2,
  RefreshCcw,
  Sprout,
} from "lucide-react";

const App = () => {
  const [observations, setObservations] = useState({ couleur: 0, expo: 0 });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleDiagnose = async () => {
    setLoading(true);
    // Simulation d'un délai pour l'effet visuel
    setTimeout(async () => {
      try {
        const response = await fetch(
          `http://localhost:8000/diagnose?couleur=${observations.couleur}&expo=${observations.expo}`,
        );
        const data = await response.json();
        setResults(data.diagnostic);
      } catch (error) {
        console.error("Erreur backend", error);
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-green-50 via-slate-50 to-emerald-100 p-4 md:p-8 font-sans text-slate-800">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto text-center mb-10"
      >
        <div className="flex justify-center mb-4">
          <div className="bg-green-600 p-3 rounded-2xl shadow-lg shadow-green-200">
            <Sprout size={32} className="text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 mb-2">
          L'Intuition <span className="text-green-600">Verte</span>
        </h1>
        <p className="text-slate-500 italic">
          Diagnostic intelligent par réseau bayésien
        </p>
      </motion.div>

      <main className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 items-start">
        {/* Formulaire - Section Gauche */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/70 backdrop-blur-md border border-white rounded-3xl shadow-xl p-8"
        >
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Leaf className="text-green-500" size={20} />
            Observations
          </h2>

          <div className="space-y-6">
            <div className="group">
              <label className="block text-sm font-semibold text-slate-600 mb-2 ml-1">
                Couleur des feuilles
              </label>
              <div className="relative">
                <select
                  className="w-full bg-white border border-slate-200 rounded-xl p-3 pl-10 appearance-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none"
                  onChange={(e) =>
                    setObservations({
                      ...observations,
                      couleur: parseInt(e.target.value),
                    })
                  }
                >
                  <option value="0">Vertes et éclatantes</option>
                  <option value="1">Jaunies ou pâles</option>
                  <option value="2">Taches brunes / sèches</option>
                </select>
                <div className="absolute left-3 top-3.5 text-slate-400 group-focus-within:text-green-500 transition-colors">
                  <Droplets size={18} />
                </div>
              </div>
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-slate-600 mb-2 ml-1">
                Exposition lumineuse
              </label>
              <div className="relative">
                <select
                  className="w-full bg-white border border-slate-200 rounded-xl p-3 pl-10 appearance-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none"
                  onChange={(e) =>
                    setObservations({
                      ...observations,
                      expo: parseInt(e.target.value),
                    })
                  }
                >
                  <option value="0">Ombre ou intérieur sombre</option>
                  <option value="1">Plein soleil / Fenêtre sud</option>
                </select>
                <div className="absolute left-3 top-3.5 text-slate-400 group-focus-within:text-orange-400 transition-colors">
                  <Sun size={18} />
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleDiagnose}
              disabled={loading}
              className={`w-full flex justify-center items-center gap-2 py-4 rounded-xl font-bold text-white shadow-lg transition-all
                ${loading ? "bg-slate-400" : "bg-gradient-to-r from-green-600 to-emerald-500 hover:shadow-green-200"}`}
            >
              {loading ? (
                <RefreshCcw className="animate-spin" size={20} />
              ) : (
                <>Lancer l'analyse</>
              )}
            </motion.button>
          </div>
        </motion.div>

        {/* Résultats - Section Droite */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {!results && !loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-3xl p-8"
              >
                <AlertCircle size={48} strokeWidth={1} className="mb-4" />
                <p className="text-center">
                  En attente de vos observations pour générer un diagnostic
                  probabiliste.
                </p>
              </motion.div>
            )}

            {results && !loading && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-900 text-white rounded-3xl shadow-2xl p-8 h-full"
              >
                <div className="flex items-center gap-2 mb-8 text-emerald-400">
                  <CheckCircle2 size={24} />
                  <h2 className="text-xl font-bold text-white">
                    Analyse terminée
                  </h2>
                </div>

                <div className="space-y-8">
                  {results.map((res, index) => (
                    <div key={index} className="relative">
                      <div className="flex justify-between items-end mb-2">
                        <span className="text-slate-400 font-medium uppercase tracking-wider text-xs">
                          {res.label}
                        </span>
                        <span className="text-2xl font-mono font-bold text-emerald-400">
                          {res.value}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${res.value}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className={`h-full rounded-full ${
                            res.value > 50 ? "bg-emerald-500" : "bg-slate-600"
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 p-4 bg-slate-800/50 rounded-2xl border border-slate-700">
                  <p className="text-sm text-slate-300 leading-relaxed italic">
                    Note : Ce diagnostic est basé sur des probabilités
                    bayésiennes. Si le score "Trop d'eau" est élevé, vérifiez le
                    drainage de votre pot avant d'arroser à nouveau.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default App;
