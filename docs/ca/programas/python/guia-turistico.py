from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

ciutats = {"HUELVA": (33, 121), "SEVILLA": (80, 112), "CADIZ": (65, 165), "MALAGA": (158, 153),
            "CORDOBA": (140, 82), "JAEN": (189, 89), "GRANADA": (199, 125), "ALMERIA": (254, 146)}

for nom, (x, y) in ciutats.items():
    robot.ves_a(x, y, 45)
    robot.pantalla(BLAU)
    robot.text(nom)
    robot.nota(79, 250)
    robot.espera(1.5)
