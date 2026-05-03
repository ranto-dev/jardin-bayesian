import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Leaf,
  Droplets,
  Sun,
  AlertCircle,
  CheckCircle2,
  RefreshCcw,
  Sprout,
  Activity,
  Trees,
  ThermometerSnowflake,
} from "lucide-react";

// --- Types ---
interface ObservationState {
  couleur: number;
  terre: number;
  croissance: number;
  taches: number;
  tiges: number;
}

interface DiagnosticResult {
  label: string;
  value: number;
}

const App: React.FC = () => {
  const [observations, setObservations] = useState<ObservationState>({
    couleur: 0,
    terre: 0,
    croissance: 0,
    taches: 0,
    tiges: 0,
  });

  const [results, setResults] = useState<DiagnosticResult[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleDiagnose = async (): Promise<void> => {
    setLoading(true);
    setTimeout(async () => {
      try {
        // Envoi des 5 paramètres au backend
        const query = new URLSearchParams({
          couleur: observations.couleur.toString(),
          terre: observations.terre.toString(),
          croissance: observations.croissance.toString(),
          taches: observations.taches.toString(),
          tiges: observations.tiges.toString(),
        }).toString();

        const response = await fetch(`http://localhost:8000/diagnose?${query}`);
        const data = await response.json();
        setResults(data.diagnostic);
      } catch (error) {
        console.error("Erreur backend:", error);
      } finally {
        setLoading(false);
      }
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
          <div className="bg-green-600 p-3 rounded-2xl shadow-lg shadow-green-200 text-white">
            <Sprout size={32} />
          </div>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 mb-2">
          L'Intuition <span className="text-green-600">Verte v2.0</span>
        </h1>
        <p className="text-slate-500 italic">
          Réseau Bayésien multi-observations (5 points de contrôle)
        </p>
      </motion.div>

      <main className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8 items-start">
        {/* Formulaire - Section Gauche */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/70 backdrop-blur-md border border-white rounded-3xl shadow-xl p-8"
        >
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Activity className="text-green-500" size={20} />
            Check-list de Santé
          </h2>

          <div className="space-y-5">
            {/* 1. Couleur des feuilles */}
            <div className="group">
              <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2 mb-2">
                <Leaf size={14} /> Feuilles
              </label>
              <select
                className="w-full bg-white border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-green-500"
                value={observations.couleur}
                onChange={(e) =>
                  setObservations({ ...observations, couleur: +e.target.value })
                }
              >
                <option value={0}>Normal / Vert</option>
                <option value={1}>Jaune / Pâle</option>
                <option value={2}>Brun / Sec</option>
              </select>
            </div>

            {/* 2. Texture de la terre */}
            <div className="group">
              <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2 mb-2">
                <Droplets size={14} /> Sol
              </label>
              <select
                className="w-full bg-white border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-green-500"
                value={observations.terre}
                onChange={(e) =>
                  setObservations({ ...observations, terre: +e.target.value })
                }
              >
                <option value={0}>Humide / Frais</option>
                <option value={1}>Sec / Poussiéreux</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* 3. Croissance */}
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2 mb-2">
                  <Trees size={14} /> Vitalité
                </label>
                <select
                  className="w-full bg-white border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-green-500"
                  value={observations.croissance}
                  onChange={(e) =>
                    setObservations({
                      ...observations,
                      croissance: +e.target.value,
                    })
                  }
                >
                  <option value={0}>Croissance Rapide</option>
                  <option value={1}>Stagnation</option>
                </select>
              </div>
              {/* 4. Tiges */}
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2 mb-2">
                  <ThermometerSnowflake size={14} /> Structure
                </label>
                <select
                  className="w-full bg-white border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-green-500"
                  value={observations.tiges}
                  onChange={(e) =>
                    setObservations({ ...observations, tiges: +e.target.value })
                  }
                >
                  <option value={0}>Tiges Robustes</option>
                  <option value={1}>Tiges Molles</option>
                </select>
              </div>
            </div>

            {/* 5. Taches */}
            <div className="group">
              <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2 mb-2">
                <AlertCircle size={14} /> Anomalies
              </label>
              <select
                className="w-full bg-white border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-green-500"
                value={observations.taches}
                onChange={(e) =>
                  setObservations({ ...observations, taches: +e.target.value })
                }
              >
                <option value={0}>Pas de taches</option>
                <option value={1}>Taches présentes</option>
              </select>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleDiagnose}
              disabled={loading}
              className={`w-full flex justify-center items-center gap-2 py-4 mt-4 rounded-xl font-bold text-white shadow-lg transition-all
                ${loading ? "bg-slate-400" : "bg-gradient-to-r from-green-600 to-emerald-500 hover:shadow-green-200"}`}
            >
              {loading ? (
                <RefreshCcw className="animate-spin" size={20} />
              ) : (
                "Calculer les Probabilités"
              )}
            </motion.button>
          </div>
        </motion.div>

        {/* Résultats - Section Droite */}
        <div className="relative min-h-[500px]">
          <AnimatePresence mode="wait">
            {!results && !loading ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-300 rounded-3xl p-8 bg-white/20"
              >
                <p className="text-center font-medium">
                  Saisissez les observations pour que l'IA puisse inférer la
                  cause de santé la plus probable.
                </p>
              </motion.div>
            ) : (
              results &&
              !loading && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-slate-900 text-white rounded-3xl shadow-2xl p-8 h-full"
                >
                  <div className="flex items-center gap-2 mb-8 text-emerald-400 border-b border-slate-700 pb-4">
                    <CheckCircle2 size={24} />
                    <h2 className="text-xl font-bold text-white">
                      Diagnostic Inférentiel
                    </h2>
                  </div>

                  <div className="space-y-10">
                    {results.map((res, index) => (
                      <div key={index}>
                        <div className="flex justify-between items-end mb-2">
                          <span className="text-slate-400 font-medium text-xs">
                            {res.label}
                          </span>
                          <span className="text-2xl font-mono font-bold text-emerald-400">
                            {res.value}%
                          </span>
                        </div>
                        <div className="w-full bg-slate-800 rounded-full h-4 overflow-hidden border border-slate-700">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${res.value}%` }}
                            transition={{ duration: 1.2 }}
                            className={`h-full rounded-full ${res.value > 50 ? "bg-emerald-500 shadow-[0_0_10px_#10b981]" : "bg-slate-600"}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-12 p-5 bg-emerald-900/20 rounded-2xl border border-emerald-500/30 text-sm text-emerald-100 italic leading-relaxed">
                    L'IA a croisé vos 5 points de données. Contrairement à un
                    algorithme classique, elle a pris en compte que certains
                    signes (comme les taches) peuvent atténuer ou renforcer la
                    probabilité d'une erreur d'arrosage.
                  </div>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default App;
