from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

for compte in range(5, 0, -1):
    robot.pantalla(NEGRE)
    robot.text(compte, mida=12, color=GROC)
    robot.nota(60, 150)
    robot.espera(0.6)
robot.pantalla(TARONJA)
for i in range(12):
    robot.nota(60 + i * 2, 60)
