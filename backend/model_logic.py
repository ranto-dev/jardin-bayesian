from pgmpy.models import DiscreteBayesianNetwork
from pgmpy.factors.discrete import TabularCPD
from pgmpy.inference import VariableElimination

def get_garden_inference():
    # Structure optimisée : On lie TextureTerre directement à l'Arrosage
    # car c'est un indicateur physique direct, pas seulement un symptôme de santé.
    model = DiscreteBayesianNetwork([
        ('Arrosage', 'EtatPlante'),
        ('Exposition', 'EtatPlante'),
        ('Nutriments', 'EtatPlante'),
        
        ('Arrosage', 'TextureTerre'), # Lien direct pour plus de précision
        ('EtatPlante', 'CouleurFeuille'),
        ('EtatPlante', 'Croissance'),
        ('EtatPlante', 'PresenceTaches'),
        ('EtatPlante', 'ForceTiges')
    ])

    # --- CPD CAUSES ---
    # On assume une distribution plus réaliste (l'arrosage correct est le plus fréquent)
    cpd_arrosage = TabularCPD('Arrosage', 3, [[0.2], [0.6], [0.2]]) # 0:Peu, 1:Ok, 2:Trop
    cpd_expo = TabularCPD('Exposition', 2, [[0.5], [0.5]])            
    cpd_nutriments = TabularCPD('Nutriments', 2, [[0.8], [0.2]])     

    # --- CPD ETAT PLANTE (La logique du diagnostic) ---
    # Cette table définit comment les causes se combinent. 
    # Si Arrosage=Ok(1), Expo=Ok(0) et Nutriments=Ok(0), la plante est Saine à 99%.
    cpd_etat = TabularCPD(
        variable='EtatPlante', variable_card=2,
        values=[
            # Combinaisons (Arrosage x Expo x Nutr) : 000, 001, 010, 011, 100, 101, 110, 111, 200, 201, 210, 211
            [0.1, 0.05, 0.1, 0.01, 0.99, 0.7, 0.8, 0.4, 0.1, 0.05, 0.1, 0.01], # Saine
            [0.9, 0.95, 0.9, 0.99, 0.01, 0.3, 0.2, 0.6, 0.9, 0.95, 0.9, 0.99]  # Stressée
        ],
        evidence=['Arrosage', 'Exposition', 'Nutriments'],
        evidence_card=[3, 2, 2]
    )

    # --- CPD OBSERVATIONS (Affinage des poids) ---
    
    # Texture Terre : Liée DIRECTEMENT à l'Arrosage (Crucial pour la précision)
    # Si Arrosage=Peu(0) -> Terre Sèche(1) à 95%
    # Si Arrosage=Trop(2) -> Terre Humide(0) à 98%
    cpd_terre = TabularCPD(
        variable='TextureTerre', variable_card=2,
        values=[
            [0.05, 0.6, 0.98], # Humide
            [0.95, 0.4, 0.02]  # Sèche
        ],
        evidence=['Arrosage'], evidence_card=[3]
    )

    # Couleur : Le stress produit du jaune (1) ou du brun (2)
    cpd_couleur = TabularCPD('CouleurFeuille', 3, 
                             [[0.95, 0.15], # Vert (Si Saine vs Stressée)
                              [0.04, 0.50], # Jaune
                              [0.01, 0.35]], # Brun
                             ['EtatPlante'], [2])
    
    cpd_croissance = TabularCPD('Croissance', 2, [[0.9, 0.1], [0.1, 0.9]], ['EtatPlante'], [2])
    cpd_taches = TabularCPD('PresenceTaches', 2, [[0.95, 0.3], [0.05, 0.7]], ['EtatPlante'], [2])
    cpd_tiges = TabularCPD('ForceTiges', 2, [[0.95, 0.2], [0.05, 0.8]], ['EtatPlante'], [2])

    model.add_cpds(cpd_arrosage, cpd_expo, cpd_nutriments, cpd_etat, 
                   cpd_couleur, cpd_terre, cpd_croissance, cpd_taches, cpd_tiges)
    
    return VariableElimination(model)

inference_engine = get_garden_inference()