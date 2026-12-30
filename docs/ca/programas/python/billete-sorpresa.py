from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

ciutats = {"HUELVA": (33, 121), "SEVILLA": (80, 112), "CADIZ": (65, 165), "MALAGA": (158, 153),
            "CORDOBA": (140, 82), "JAEN": (189, 89), "GRANADA": (199, 125), "ALMERIA": (254, 146)}

while True:
    desti = input("A quina ciutat vas? ").upper()
    if desti in ciutats:
        x, y = ciutats[desti]
        robot.nota(76, 300)
        robot.ves_a(x, y, 45)
        robot.imatge("happy")
    else:
        robot.imatge("no")
