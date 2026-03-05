Feature: Lahutamis funktsioon

  Scenario: Kasutaja saab kasutada lahutamis funktsiooni kalkulaatoril
    Given Kasutaja avab kalkulaatorilehe 
    When Kasutaja sisestab kehtiva lahutamistehte
    And Vajutab = Nuppu
    Then Kasutaja peaks nägema lahutamistehte vastust
