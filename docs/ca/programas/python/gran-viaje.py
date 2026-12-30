from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

planetes = {"MERCURI": (66, 55), "VENUS": (88, 132), "TERRA": (118, 66), "MART": (146, 140),
            "JUPITER": (182, 68), "SATURN": (214, 140), "URA": (249, 58), "NEPTU": (276, 136)}

nota = 84
for nom, (x, y) in planetes.items():
    robot.ves_a(x, y, 45)
    robot.pantalla(NEGRE)
    robot.text(nom, mida=4)
    nota = nota - 5
    robot.nota(nota, 400)
