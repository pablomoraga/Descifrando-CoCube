from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

while True:
    input("Quina X i quina Y creus que són? Retorn per veure-ho ")
    x, y, angle = robot.on()
    robot.pantalla(NEGRE)
    robot.text(f"X {x}", 50, GROC, 7)
    robot.text(f"Y {y}", 140, VERD, 7)
