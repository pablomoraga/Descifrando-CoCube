from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

while True:
    tecla = input("a o b? ")
    if tecla == "a":
        robot.imatge("happy")
        robot.nota(76, 200)
    else:
        robot.imatge("angry")
        robot.nota(40, 400)
