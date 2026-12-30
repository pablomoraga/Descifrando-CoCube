from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

residus = {"POT": 185, "POMA": 255, "LLAUNA": 45, "DIARI": 115}
punts = 0
for ronda in range(5):
    nom = random.choice(list(residus))
    robot.pantalla(BLAU)
    robot.text(nom, mida=4)
    robot.espera(6)
    x, y, angle = robot.on()
    if abs(x - residus[nom]) < 32 and y < 75:
        punts = punts + 1
        robot.nota(84, 300)
    else:
        robot.nota(45, 400)
robot.pantalla(VERD)
robot.text(punts, mida=14)
