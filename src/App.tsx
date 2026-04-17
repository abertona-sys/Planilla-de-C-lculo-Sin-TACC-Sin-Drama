import React, { useState, useMemo } from 'react';
import { Calculator, RefreshCcw, DollarSign, PlusCircle, Trash2, ArrowRight } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('costos');
  
  // Estado para la calculadora de costos
  const [ingredients, setIngredients] = useState([
    { id: 1, name: 'Fécula de Mandioca', pricePerPackage: 3500, packageWeight: 500, usedAmount: 150 },
    { id: 2, name: 'Almidón de Maíz', pricePerPackage: 2800, packageWeight: 500, usedAmount: 200 },
  ]);
  const [portions, setPortions] = useState(12);

  // Estado para el buscador de sustituciones
  const [searchQuery, setSearchQuery] = useState('');

  const substitutions = [
    { target: 'Goma Xántica', replacement: 'Chuño de Mandioca', ratio: 'Hacer chuño (1 cda mandioca + 100ml agua) e incorporar en CALIENTE.', context: 'Para masas elásticas (Pizzas, facturas, pan).' },
    { target: 'Goma Xántica', replacement: 'Goma Guar', ratio: '1 a 1 (Mismos gramos)', context: 'Para batidos, bizcochuelos o budines.' },
    { target: 'Psyllium en polvo', replacement: 'Lino molido', ratio: 'Multiplicar dosis x4 e hidratar en agua caliente.', context: 'Oscurece la miga. Ideal para panes rústicos.' },
    { target: 'Harina de Arroz', replacement: 'Harina de Sorgo / Trigo Sarraceno', ratio: '1 a 1 (Mismos gramos)', context: 'El sarraceno aporta sabor fuerte y color oscuro.' },
    { target: 'Almidón de Maíz', replacement: 'Fécula de Papa', ratio: '1 a 1 (Mismos gramos)', context: 'Mantiene la estructura suave y ligera.' },
    { target: 'Manteca', replacement: 'Aceite neutro (Girasol/Maíz)', ratio: 'Reducir un 20%. (Ej: 100g manteca = 80g aceite)', context: 'Ideal para budines. No sirve para hojaldrar medialunas.' }
  ];

  const addIngredient = () => {
    const newId = ingredients.length > 0 ? Math.max(...ingredients.map(i => i.id)) + 1 : 1;
    setIngredients([...ingredients, { id: newId, name: '', pricePerPackage: 0, packageWeight: 0, usedAmount: 0 }]);
  };

  const removeIngredient = (id) => {
    setIngredients(ingredients.filter(ing => ing.id !== id));
  };

  const updateIngredient = (id: number, field: string, value: any) => {
    const updated = ingredients.map(ing => {
      if (ing.id === id) {
        return { ...ing, [field]: value };
      }
      return ing;
    });
    setIngredients(updated);
  };

  const calculateTotalCost = () => {
    return ingredients.reduce((total, ing) => {
      if (!ing.pricePerPackage || !ing.packageWeight || !ing.usedAmount) return total;
      const pricePerGram = ing.pricePerPackage / ing.packageWeight;
      return total + (pricePerGram * ing.usedAmount);
    }, 0);
  };

  const totalCost = calculateTotalCost();
  const costWithMarkup = totalCost * 1.20; // +20% gas, luz, etc.
  const costPerPortion = portions > 0 ? costWithMarkup / portions : 0;

  const filteredSubs = useMemo(() => {
    if (!searchQuery) return substitutions;
    return substitutions.filter(sub => 
      sub.target.toLowerCase().includes(searchQuery.toLowerCase()) || 
      sub.replacement.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-amber-50 text-slate-800 font-sans p-4 md:p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-amber-100">
        
        {/* Header */}
        <div className="bg-emerald-800 p-6 text-white">
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
            <Calculator className="w-8 h-8 text-amber-400" />
            Ecosistema Sin TACC
          </h1>
          <p className="text-emerald-100 mt-2">Planilla Inteligente de Costos y Sustituciones</p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('costos')}
            className={`flex-1 py-4 px-6 text-center font-semibold transition-colors duration-200 flex items-center justify-center gap-2 ${
              activeTab === 'costos' ? 'text-emerald-700 border-b-4 border-emerald-600 bg-emerald-50/50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <DollarSign className="w-5 h-5" />
            Calcular Costos
          </button>
          <button
            onClick={() => setActiveTab('sustituciones')}
            className={`flex-1 py-4 px-6 text-center font-semibold transition-colors duration-200 flex items-center justify-center gap-2 ${
              activeTab === 'sustituciones' ? 'text-emerald-700 border-b-4 border-emerald-600 bg-emerald-50/50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <RefreshCcw className="w-5 h-5" />
            Sustituciones
          </button>
        </div>

        {/* Content - Calculadora */}
        {activeTab === 'costos' && (
          <div className="p-6 md:p-8 animate-in fade-in duration-300">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
              <h2 className="text-xl font-bold text-gray-800">Receta a calcular</h2>
              <div className="flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-lg">
                <label className="font-semibold text-amber-900 text-sm">¿Cuántas unidades rinde?</label>
                <input
                  type="number"
                  min="1"
                  value={portions}
                  onChange={(e) => setPortions(Number(e.target.value))}
                  className="w-16 p-1 rounded border-amber-300 text-center font-bold"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-600 text-sm">
                    <th className="p-3 font-semibold rounded-tl-lg">Ingrediente</th>
                    <th className="p-3 font-semibold">Precio Paquete ($)</th>
                    <th className="p-3 font-semibold">Gramos x Paquete</th>
                    <th className="p-3 font-semibold">Gramos Usados</th>
                    <th className="p-3 font-semibold text-right">Costo Parcial</th>
                    <th className="p-3 rounded-tr-lg"></th>
                  </tr>
                </thead>
                <tbody>
                  {ingredients.map((ing) => {
                    const partialCost = ing.pricePerPackage && ing.packageWeight && ing.usedAmount
                      ? (ing.pricePerPackage / ing.packageWeight) * ing.usedAmount
                      : 0;

                    return (
                      <tr key={ing.id} className="border-b border-gray-100 hover:bg-gray-50/50">
                        <td className="p-2">
                          <input
                            type="text"
                            placeholder="Ej. Almidón de Maíz"
                            value={ing.name}
                            onChange={(e) => updateIngredient(ing.id, 'name', e.target.value)}
                            className="w-full p-2 border border-gray-200 rounded focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="number"
                            placeholder="$0"
                            value={ing.pricePerPackage || ''}
                            onChange={(e) => updateIngredient(ing.id, 'pricePerPackage', Number(e.target.value))}
                            className="w-full p-2 border border-gray-200 rounded focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="number"
                            placeholder="Ej. 500g"
                            value={ing.packageWeight || ''}
                            onChange={(e) => updateIngredient(ing.id, 'packageWeight', Number(e.target.value))}
                            className="w-full p-2 border border-gray-200 rounded focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="number"
                            placeholder="Ej. 100g"
                            value={ing.usedAmount || ''}
                            onChange={(e) => updateIngredient(ing.id, 'usedAmount', Number(e.target.value))}
                            className="w-full p-2 border border-gray-200 rounded focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                          />
                        </td>
                        <td className="p-2 text-right font-semibold text-gray-700">
                          ${partialCost.toFixed(2)}
                        </td>
                        <td className="p-2 text-center">
                          <button
                            onClick={() => removeIngredient(ing.id)}
                            className="text-red-400 hover:text-red-600 p-2"
                            title="Eliminar ingrediente"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <button
              onClick={addIngredient}
              className="mt-4 flex items-center gap-2 text-emerald-600 hover:text-emerald-800 font-semibold py-2 px-4 rounded hover:bg-emerald-50 transition-colors"
            >
              <PlusCircle className="w-5 h-5" />
              Agregar Ingrediente
            </button>

            {/* Panel de Resultados */}
            <div className="mt-8 bg-gray-50 border border-gray-200 rounded-xl p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm text-gray-500 font-medium mb-1">Costo Ingredientes</p>
                  <p className="text-2xl font-bold text-gray-800">${totalCost.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium mb-1">Costo Real (+20% Luz/Gas)</p>
                  <p className="text-2xl font-bold text-amber-600">${costWithMarkup.toFixed(2)}</p>
                </div>
                <div className="bg-emerald-600 text-white p-4 rounded-lg shadow-md -mt-4 mb-[-1rem] md:mb-0 md:mt-[-1rem] flex flex-col justify-center border-b-4 border-emerald-800">
                  <p className="text-sm text-emerald-100 font-medium mb-1">Costo por unidad ({portions})</p>
                  <p className="text-3xl font-bold">${costPerPortion.toFixed(2)}</p>
                </div>
              </div>
            </div>
            
            <div className="mt-4 text-sm text-gray-500 italic">
              * Para vender y ser rentable (estilo Sandra L.), sugerimos multiplicar el Costo Real por 2.5 o 3.
            </div>
          </div>
        )}

        {/* Content - Sustituciones */}
        {activeTab === 'sustituciones' && (
          <div className="p-6 md:p-8 animate-in fade-in duration-300">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-800 mb-2">Motor de Sustitución Segura</h2>
              <p className="text-gray-600 mb-4">¿Te falta un ingrediente? Buscalo abajo para ver cómo reemplazarlo sin arruinar la química de tu receta.</p>
              
              <input
                type="text"
                placeholder="Buscar ingrediente faltante... (ej. Goma Xántica, Psyllium)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-lg shadow-sm"
              />
            </div>

            <div className="grid gap-4">
              {filteredSubs.length > 0 ? (
                filteredSubs.map((sub, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-3">
                      <div className="bg-red-50 text-red-700 px-3 py-1 rounded-full font-semibold text-sm border border-red-100">
                        Falta: {sub.target}
                      </div>
                      <ArrowRight className="hidden md:block text-gray-400 w-5 h-5" />
                      <div className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-bold text-sm border border-emerald-100">
                        Usá: {sub.replacement}
                      </div>
                    </div>
                    <div className="pl-0 md:pl-2">
                      <p className="text-gray-800 font-medium mb-1"><span className="text-gray-500 text-sm uppercase tracking-wider">Proporción:</span> {sub.ratio}</p>
                      <p className="text-gray-600 text-sm"><span className="text-amber-600 font-medium">Contexto ideal:</span> {sub.context}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-gray-500">
                  No encontramos sustituciones para "{searchQuery}". Asegurate de usar ingredientes aprobados en el Método Textura Perfecta.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

