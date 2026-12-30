from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

for vegada in range(8):
    dau = random.randint(1, 6)
    robot.pantalla(NEGRE)
    robot.text(dau, 48, mida=14)
robot.pantalla(VERMELL)
robot.text(dau, 48, mida=14)
