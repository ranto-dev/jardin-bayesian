from pgmpy.models import DiscreteBayesianNetwork
from pgmpy.factors.discrete import TabularCPD
from pgmpy.inference import VariableElimination

def get_garden_inference():
    # Définition de la structure du réseau
    model = DiscreteBayesianNetwork([
        ('Arrosage', 'EtatPlante'),
        ('Exposition', 'EtatPlante'),
        ('EtatPlante', 'CouleurFeuille'),
        ('EtatPlante', 'TextureTerre')
    ])

    # CPD Arrosage: 0: Sec, 1: Normal, 2: Trop
    cpd_arrosage = TabularCPD(variable='Arrosage', variable_card=3, values=[[0.3], [0.4], [0.3]])
    
    # CPD Exposition: 0: Ombre, 1: Soleil
    cpd_expo = TabularCPD(variable='Exposition', variable_card=2, values=[[0.5], [0.5]])

    # CPD EtatPlante (Saine/Stressée) dépendant de l'Arrosage et l'Exposition
    cpd_etat = TabularCPD(
        variable='EtatPlante', variable_card=2,
        values=[
            [0.9, 0.1, 0.1, 0.8, 0.1, 0.1], # Probabilité "Saine"
            [0.1, 0.9, 0.9, 0.2, 0.9, 0.9]  # Probabilité "Stressée"
        ],
        evidence=['Arrosage', 'Exposition'], evidence_card=[3, 2]
    )

    # CPD CouleurFeuille (0:Verte, 1:Jaune, 2:Brune) dépendant de l'Etat
    cpd_couleur = TabularCPD(
        variable='CouleurFeuille', variable_card=3,
        values=[
            [0.8, 0.2], # Verte
            [0.1, 0.5], # Jaune
            [0.1, 0.3]  # Brune
        ],
        evidence=['EtatPlante'], evidence_card=[2]
    )

    # CPD TextureTerre (0:Humide, 1:Sèche) dépendant de l'Etat
    cpd_terre = TabularCPD(
        variable='TextureTerre', variable_card=2,
        values=[
            [0.7, 0.3],
            [0.3, 0.7]
        ],
        evidence=['EtatPlante'], evidence_card=[2]
    )

    model.add_cpds(cpd_arrosage, cpd_expo, cpd_etat, cpd_couleur, cpd_terre)
    
    # Vérification de la validité du modèle
    if model.check_model():
        return VariableElimination(model)

inference_engine = get_garden_inference()