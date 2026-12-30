from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

# Canvia els punts intermedis fins a trobar un camí segur
cami = [(60, 50), (150, 58), (250, 62)]
for x, y in cami:
    robot.ves_a(x, y)
robot.imatge("happy")
robot.nota(84, 400)
