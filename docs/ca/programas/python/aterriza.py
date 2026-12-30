from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

robot.ordre("CoCube rotate to target", 146, 140, 30)
input("Retorn per enlairar-se")
robot.rodes(45, 45)
input("Retorn per aterrar!")
robot.frena()
x, y, angle = robot.on()
punts = max(0, 100 - 2 * (abs(x - 146) + abs(y - 140)))
robot.pantalla(NEGRE)
robot.text(punts, mida=12)
