from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

while True:
    tecla = input("¿a o b? ")
    if tecla == "a":
        robot.imagen("happy")
        robot.nota(76, 200)
    else:
        robot.imagen("angry")
        robot.nota(40, 400)
