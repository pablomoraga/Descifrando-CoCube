from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

punts = 0
while True:
    input("Retorn per sumar un punt")
    punts = punts + 1
    robot.pantalla(LILA)
    robot.text(punts, 70, mida=13)
    if punts % 10 == 0:
        robot.nota(84, 250)
